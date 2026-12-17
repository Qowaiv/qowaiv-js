# ZOD integration

For a smooth integration, qowaiv JS defines extensions on ZOD:

```typescript
const definition = z.object({
     id: q.guid(),
	 emailAddress: q.email(), // by default, IP-based email and single label domains are not allowed
	 iban: q.iban(),
	 dateofBirth: q.dateOnly(),
	 rate: q.percentage(),
	 postalCode: q.postalCode(),
});
```

To allow IP-based email addresses or single-label domains, drop those checks:

```typescript
email: q.email().ipbased().toplevel(),
```
