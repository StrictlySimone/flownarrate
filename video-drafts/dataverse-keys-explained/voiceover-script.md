# Voiceover script

Read at an easy pace. Times are when each line starts in the picture. The video is silent, so record this over it, or use it as a guide.

- **0:00** Here is a sheet of expense claims.
- **0:03** Priya has filed four. Her email is typed out on every row.
- **0:07** Her email changes, and someone updates one row.
- **0:10** Now the sheet holds two emails for one person.
- **0:15** Fix it by giving people their own table.
- **0:18** A table is rows and columns. Each row is one employee.
- **0:22** Each column has a type, so a date column won’t accept a name.
- **0:28** Names repeat. Two people can both be Sam Lee.
- **0:32** So every row gets an ID of its own. That is the primary key. It is never empty and never repeats.
- **0:37** Work email can be an alternate key: another column that must be unique. Dataverse refuses a duplicate.
- **0:44** Now the claims table. A claim doesn’t copy Priya’s details.
- **0:48** It stores her ID in a lookup column. In database terms, that is a foreign key.
- **0:53** One employee can have many claims. That is a one-to-many relationship.
- **0:58** Follow the ID and you find everything about her.
- **1:03** Priya’s email changes again. This time we edit one row.
- **1:07** Every claim reads the email from that row, so they all show the new one.
- **1:11** Splitting data so each fact lives in one place is called normalising.
- **1:18** Approving a claim takes three writes to the database.
- **1:23** As one transaction, it is all or nothing. If the third fails, the first two are undone.
- **1:28** A flow doesn’t do that by default. Step three fails, but steps one and two stay done.
- **1:32** So plan for what happens after a failure, and write it down.
- **1:37** Store each fact once. Point to it.
- **1:41** More at flownarrate.com.
