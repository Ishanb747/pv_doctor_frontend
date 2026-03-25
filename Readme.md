# Assignment Answers

---
![STRC Chart](images/1.png)
![STRC Chart](images/2.png)


## Q1 A) What assumptions did you make about the data?

- assumption made was that each data point is continuous (no breaks in data)
- all files are CSV and have the same column structure
- data types are consistent across files
- dataset is small for now
- duplicates are not handled, but based on given data, none exist

---

## Q1 B) What would break your solution?

- if columns are different across files
- if files are not CSV
- if duplicates exist (would require `.drop_duplicates()`)
- if dataset becomes too large
- bad CSV formatting or random/unstructured data

---

## Q3 A) What data sources are likely used to generate this red time series?

- data is likely coming from APIs such as:
  - Yahoo Finance
  - Nasdaq
- these provide real-time and historical stock price data

---

## Q3 B) How is data processed & updated in near real-time?

- data comes via websocket
- backend aggregates data into intervals (e.g., ~10s or 1 min)
- stored in a time-series database
- frontend updates chart continuously with new points

---

## Q3 C) How to reduce visual noise (without changing data)?

- reduce number of points shown
- average data where there are too many points

---

## Q3 D) If dataset grows to 10 million rows:
### What breaks?

- loading all data becomes slow
- current approach (fetching all 982 rows) will not scale
- re-rendering becomes expensive

### How would you fix it?

- do not send all data to frontend
- create different datasets (or JSON responses) based on time ranges
- load only required data
- keep aggregation logic same for recent data
- handle large data on backend instead of frontend