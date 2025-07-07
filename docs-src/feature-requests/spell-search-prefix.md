## Feature Request: Spell Search Prefix Matching

**Background:**
Current search functionality in the SpellList returns any spell whose name contains the query string anywhere. This leads to overly broad results, such as returning "Anthropomorphize" when searching for "or". Users expect the search to match only when a spell name begins with the query.

**Design Changes:**
Update the filtering logic so the query must match the beginning of at least one word in the spell name. The match should be case-insensitive and work for multi-word spell names separated by spaces or slashes.

**Impact:**
Provides more accurate search results, improving usability for players looking for a specific spell. Performance impact is minimal.

**API Changes:**
None.

**Implementation Details:**
Modify the SpellList filter to split each spell name into words and check that the query is a prefix of one of those words. Add unit tests that verify the new search behavior.

**Assumptions:**

- Spell names are composed of space- or slash-separated words.
- Search remains case-insensitive.

**Evaluation Criteria:**

- Searching "or" only returns "Oracle".
- Searching "bl" returns "Arcane Blast", "Black Speech", and "Demonic Blessing".
- Other existing search behavior remains unchanged.

Status: Completed
