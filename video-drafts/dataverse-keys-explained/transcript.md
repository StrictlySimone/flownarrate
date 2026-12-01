# Transcript with audio description

Audio description lines are marked **AD**. The video has no voiceover yet, so the spoken lines below are the voiceover script.

**AD:** A table of four expense claims, all filed by Priya Nair. Her email appears on every row.

Here is a sheet of expense claims. Priya has filed four. Her email is typed out on every row.

**AD:** One email changes. The other three rows are outlined in orange and a line reads: Two emails for one person. Which one is right?

Her email changes, and someone updates one row. Now the sheet holds two emails for one person.

**AD:** A table called Employees with columns Name (text), Work email (text) and Start date (date). A box tries to enter the word Priya as a start date and is rejected: not a date.

Fix it by giving people their own table. A table is rows and columns. Each row is one employee. Each column has a type, so a date column won’t accept a name.

**AD:** Two rows are both named Sam Lee. An Employee ID column appears and is outlined as the primary key. The Work email column is outlined as an alternate key. A new row with a repeated email is refused.

Names repeat. Two people can both be Sam Lee. So every row gets an ID of its own. That is the primary key. It is never empty and never repeats. Work email can be an alternate key: another column that must be unique. Dataverse refuses a duplicate.

**AD:** An Employees table with one row for Priya, and an Expense claims table with four rows. Each claim holds Priya’s ID in a Lookup column. Four lines join the claims to her row, labelled one and many.

Now the claims table. A claim doesn’t copy Priya’s details. It stores her ID in a lookup column. In database terms, that is a foreign key. One employee can have many claims. That is a one-to-many relationship. Follow the ID and you find everything about her.

**AD:** Priya’s email changes in the Employees table. All four claims show the new email, outlined in green. A note reads: One fact, one place.

Priya’s email changes again. This time we edit one row. Every claim reads the email from that row, so they all show the new one. Splitting data so each fact lives in one place is called normalising.

**AD:** Two panels list three steps: Set claim to Approved, Create payment row, Update team budget. In the left panel, the third step fails and all steps end as undone: Nothing changed. In the right panel, two steps succeed and the third fails: Claim says Approved. Budget is out.

Approving a claim takes three writes to the database. As one transaction, it is all or nothing. If the third fails, the first two are undone. A flow doesn’t do that by default. Step three fails, but steps one and two stay done. So plan for what happens after a failure, and write it down.

**AD:** A run summary with four green dots: Table, Primary key, Lookup, Normalising. The flow·narrate name and flownarrate.com appear.

Store each fact once. Point to it. More at flownarrate.com.
