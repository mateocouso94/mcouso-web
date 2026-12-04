---
title: An AI as my homelab's L1 and L2 support (with me as L3)
date: 2026-12-04
summary: "I built an MCP server so Claude can check and troubleshoot my homelab: containers, disks, backups, monitoring and DNS. What it can't do is change anything without my approval. Here's how it's designed, why this time the AI runs in the cloud, and what it found on day one."
tags: [AI, MCP, Claude, Homelab, Security, Automation]
---

In any IT operations team, incidents go through tiers. L1 takes the alert and checks the basics, L2 digs in and finds the cause, and L3 decides what gets changed. In my [homelab](/en/notes/como-esta-montado-mi-homelab/) all three tiers were me: when something broke, I had to SSH in, check containers, logs and backups, and then fix it.

What took most of my time wasn't the fixing, it was working out what was going on. That's the part I wanted to delegate. The decision to change something, I didn't.

So I built an **MCP server** that lets an AI act as L1 and L2: it checks, investigates and gives me the likely cause with the evidence. I'm still L3: every change needs my approval.

## What an MCP is

MCP (*Model Context Protocol*) is an open standard for letting an AI use external tools. In practice, it's a small server that tells the AI "this is what you can do": each tool has a name, a description and some parameters, and the AI decides when to use it.

I connect it to Claude as a custom connector, so I use it from the app, on my computer or on my phone. I ask "did last night's backups run?" and Claude decides what to query on each machine to answer.

## The split: L1, L2 and L3

The server has 18 tools, split into two groups.

**Read-only (11): the AI uses them without asking.** Each mini PC's status, disk space and SMART health, containers and their logs, pending updates, backup results, Uptime Kuma monitors, AdGuard stats and whether the website responds.

**Actions (7): always with my approval.** Restart a container, update a Docker stack, start a backup, apply system updates, reboot a mini PC (and cancel that reboot) and wake my desktop with Wake-on-LAN.

When Claude wants to use an action, the app shows me which one and with what parameters, and waits for my yes. It's the same flow as a change in a real team: someone proposes, someone else approves.

There's also a third group that **doesn't go through the AI at all**: routine work. Debian and Docker updates install themselves overnight, and each mini PC reboots only if it needs to, staggered so both are never down at the same time. "Update and reboot if needed" doesn't need intelligence, it needs to work every time, even when the internet is down. The AI comes afterwards: at 6:45 it checks how the night went and leaves me a report for when I get up.

## How it's built

```
Claude (app)
   │ HTTPS + OAuth
   ▼
Cloudflare tunnel ──▶ MCP server (Docker, on the monitoring mini PC)
                           │ SSH with a restricted key
             ┌─────────────┴─────────────┐
             ▼                           ▼
     agent on homelab           agent on the other mini PC
   (allowed verbs only)         (allowed verbs only)
```

- The server is written in Python with FastMCP and runs in Docker, with a read-only filesystem and no privileges.
- It reaches the internet through the same [Cloudflare tunnel](/en/notes/mi-cloudflare-en-terraform/) as this website. I added the new route with Terraform, like everything else.
- It doesn't use a shell to talk to the machines: it connects over SSH with a key that **can only run one script**, the agent, which accepts a closed list of operations.

## Security: keeping the AI on script

Giving an AI access to my servers only makes sense if what it can do is limited by design, not by good intentions.

- **No free shell.** The agent accepts specific verbs (`containers`, `logs`, `backups`, `restart`...), validates every parameter and rejects everything else. I tried feeding it things like `ping; id` or `$(id)`: it rejects them without running anything.
- **Allowlists.** Only the containers and stacks I've listed on each machine can be restarted or updated. The tunnel, the DNS and the MCP itself aren't on the list: restarting them would cut me off or take the network down, so I'd rather handle those by hand.
- **Double confirmation for the risky ones.** To update the system or reboot a mini PC, the AI has to repeat the machine's name. If it mixes them up, the action is rejected. The reboot is also scheduled one minute ahead and can be cancelled.
- **Access for me only.** The connection uses OAuth with GitHub, and the server only accepts my user.
- **Secrets kept out of environment variables.** Keys live in files mounted into the container, so they don't show up in `docker inspect`. AdGuard has its own user for the MCP, which I can revoke without touching mine.
- **Everything is logged.** Every call to the agent is written to the system log on each machine.
- **Long jobs don't depend on the connection.** Updates run as systemd units and finish even if the session drops. I check the result afterwards.

## Cloud or local: why it's Claude this time

In the note about the [daily report with local AI](/en/notes/un-informe-diario-del-homelab-con-ia-local/) I argued that my network's real data should be analysed by a model at home. Here I've done the opposite, so it's fair to explain why.

That report is generated once a day, and my PC can take a minute to boot. Running the homelab needs something else: being able to ask at any time, from my phone, and get an answer even when my PC is off. Today, only a cloud model gives me that.

What I accept is that Claude sees what the tools return: statuses, logs and service names. What I do to keep that to a minimum:

- No tool returns passwords or keys, and each tool's output has a size limit.
- There's no way to ask it to "read me this file": only the queries I've defined exist.
- The local AI report keeps running. They're two tools for two different jobs.

## The first real case came the same day

The morning I finished setting it up, there was a power cut. When I asked about the status, it saw that both mini PCs had the same uptime and had booted at the same moment, and checked that every container had come back. I didn't have to log in to any machine.

There was also a false alarm, and it was my fault. When I tested the backup tool by hand, I trimmed the output to make it shorter. The trim cut it off just before that night's backup, so it looked as if it hadn't run. On a closer look, the backup was there: it had finished at 03:39. The lesson is the usual one: before calling something broken, look at the full data.

And it found two things I wasn't looking for: an external DNS server that fails every now and then, and a device at home that makes more than half of all DNS queries. Both are on my list to investigate.

## What it doesn't do (yet)

- **It doesn't watch in real time.** It investigates when I ask and every morning with the report. For outage alerts I still have Uptime Kuma and Grafana sending to Telegram.
- **It doesn't act on its own.** It can suggest restarting something, but not do it. I prefer it that way for now: my home network has brief drops, and I don't want a one-off glitch to end in a reboot nobody asked for.
- **It doesn't bump pinned image versions.** That's a change in the repository, and I make it on purpose.

## Takeaways

- **The hard part wasn't the code, it was deciding what it can do on its own.** I wrote the code with Claude in a couple of sessions. The design decisions (what's read-only, what's an action, what stays out) were mine, and they're what really matters.
- **For routine work, the usual tools.** Overnight updates don't need AI, they need to be reliable.
- **AI as L1/L2 works because L3 is still a person.** It saves me the time spent investigating, but responsibility for the change stays with me.
