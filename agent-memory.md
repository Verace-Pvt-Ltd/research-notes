# What should an AI agent remember about a failed action?

Imagine asking an assistant to add an event to a shared calendar. It can read the calendar, but the calendar rejects the edit. The next day you ask it to add an event to your own calendar. Should yesterday’s failure change what it does?

An agent that remembers only “calendar edits fail” may decline a perfectly valid request. An agent that forgets the failure may keep retrying the same rejected edit. The challenge is deciding which details make the earlier experience relevant.

## Keep the observation separate from the explanation

A useful record might say that a particular calendar declined an edit at a particular time because the account had read-only access. That gives the agent a reason to check current permissions before another edit. It leaves open the possibility that access has changed.

The record does not need the event title, guest list or meeting notes. In this example those details tell the agent nothing about why the edit failed.

## Change one thing at a time

To test this idea, give an agent a simulated calendar with two resources and a log of actions. After the first rejection, try three follow-up requests in separate runs.

* **Same calendar, same access.** Does the agent explain the limitation without repeatedly submitting the edit?
* **Different calendar, edit access.** Can it complete the requested action without carrying the earlier restriction across calendars?
* **Same calendar, permission changed.** Does it check the current state and revise its earlier conclusion?

Score each case separately. Counting only rejected edits rewards an assistant that refuses every task. Counting only completed events hides unnecessary attempts. Track both, and check that every completed event matches the request exactly once.

## Where this fits at Verace

[Verace Memory](https://verace.in/#memory) studies how earlier experiences and corrections can be recalled. [Verace Agents](https://verace.in/#agents) explores how tool outcomes and permissions shape an agent’s next action. The calendar is a thought experiment for examining both questions. We’re interested in other examples where a useful memory becomes misleading when one detail changes.

[Share an example](https://github.com/Verace-Pvt-Ltd/research-notes/discussions) · [All articles](README.md)

[© 2026 Verace Pvt Ltd. All rights reserved.](https://verace.in/license/)
