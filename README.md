# n8n node: X.com Twitter User Search Scraper

Search X (Twitter) users by keyword and get full profiles: followers, following, bio, location, website, emails found in bios and verified status. Filter by follower count or verified accounts. Built for influencer discovery and lead lists.

This community node runs the [X.com Twitter User Search Scraper](https://apify.com/xtdata/twitter-x-user-search-scraper?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-twitter-x-user-search` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-twitter-x-user-search` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/xtdata/twitter-x-user-search-scraper?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Search terms**<br>`searchTerms` | List |  | Keywords to search users for, for example a name, a handle or a topic. Empty and duplicate terms are ignored. |
| **Maximum number of users per search term**<br>`maxItems` | Number | `20` | Maximum number of users for EACH search term. To limit the whole run, use the maximum charged results or maximum cost in the run options. Default: 50. |
| **Minimum followers**<br>`minFollowers` | Number | `0` | Only return users with at least this many followers. Users are filtered before they are saved and charged. To keep runs short, at most 5 times "maxItems" users are checked per search term, so a strict filter can return fewer users than "maxItems". |
| **Maximum followers**<br>`maxFollowers` | Number | `0` | Only return users with at most this many followers. Same scan limit as "minFollowers". |
| **Only verified users**<br>`onlyVerified` | Boolean | `false` | Only return verified users (blue verified or legacy verified). Same scan limit as "minFollowers". |
| **Custom map function**<br>`customMapFunction` | Text |  | Function that takes each of the objects as argument and returns data that will be mapped by the function itself. It runs in an isolated process with plain JavaScript only (no modules, timers, Buffer or import). See the README for the available globals. This function is not intended for filtering, pl |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "id": "4398626122",
  "url": "https://x.com/OpenAI",
  "twitterUrl": "https://twitter.com/OpenAI",
  "name": "OpenAI",
  "screen_name": "OpenAI",
  "description": "OpenAI’s mission is to ensure that artificial general intelligence benefits all of humanity. We’re hiring: https://t....",
  "followers_count": 5578607,
  "normal_followers_count": 5578607,
  "fast_followers_count": 0,
  "friends_count": 4,
  "favourites_count": 2641,
  "statuses_count": 2283,
  "media_count": 788,
  "location": "",
  "created_at": "Sun Dec 06 22:51:08 +0000 2015",
  "blocked_by": false,
  "blocking": false,
  "can_media_tag": true,
  "default_profile_image": false,
  "entities": {
    "description": {},
    "url": {}
  },
  "follow_request_sent": false,
  "followed_by": false,
  "following": false,
  "is_translator": false,
  "muting": false
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): all current Actor input fields; one n8n item per result (before, a single item with the results under keys "0", "1", ...); the Actor's example (prefill) values are no longer added to your input; failed runs now raise a clear error.

## Links

- [Actor on Apify Store](https://apify.com/xtdata/twitter-x-user-search-scraper?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/xtdata/twitter-x-user-search-scraper/issues)

## License

[MIT](LICENSE.md)
