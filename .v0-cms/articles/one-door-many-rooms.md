---
title: 'One door, many rooms: how scoped access works'
description: A single sign-in in front of everything, and a different set of rooms behind it for every identity.
date: '2026-12-10'
status: published
tags: [access, identity]
image: /v0-cms/articles/one-door-many-rooms.webp
category: Security
readingTime: 6
---

Every app on notex sits behind the same front door: **login.notex.fyi**. What you see once you're inside depends entirely on who you are.

## Identity first

You sign in once. That session is checked by every workspace you open, so there is no second password and no shared demo account passed around in a chat thread.

## Scopes, not roles

Instead of broad roles like *admin* or *viewer*, each identity is granted access to specific apps. Two people at the same company can see completely different sets of rooms, and neither can tell the other's exist.

## Why it matters for demos

Client demos often contain unreleased data. Scoped access means a pitch for one client can never leak into another's session, even if they share a meeting link.

## Audit by default

Every open is logged: who, which app, and when. When a review ends, you know exactly who saw what.
