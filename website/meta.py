import requests

TOKEN = "EAATC8SihYzEBRi5vCrjkuH1B3D3v1MW1iqZADGoNhd9BwZBZAxxw5f0RuMvVwWps8SVj1gk4I2kQguXN3tSwnVZCIs7pbb39tLbJMZB2nuP0CQyL1Rxr7yfrrIXV3oESoUpTH0VLCxJ5iIWWYhlVuNwhimYZCT32uy4srPZAgMZBZC4S5kTW07hDoM1ZBoCBPgOAzTHBkcI5hSPZBUJ3L4Ec6rl7ku9aP9tEDr3KMeLmWDNFoqwNnIgZCA3z0IKT6uZAUQ8m7FxFLiYU8bPePLbdPKeZBZAdzEU"

url = "https://graph.facebook.com/v23.0/ads_archive"

params = {
    "search_terms": "nike",
    "ad_reached_countries": ["US"],
    "fields": "page_name,page_id,ad_creation_time,ad_snapshot_url",
    "access_token": TOKEN
}

r = requests.get(url, params=params)
print(r.json())