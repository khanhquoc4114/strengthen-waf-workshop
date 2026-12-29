---
title: "Monitor"
sidebar_label: "4. Monitor"
sidebar_position: 4
---

Your rules are in place. This module shows what they are doing. CloudWatch gives you totals per web ACL and per rule, while the logs record individual requests. The workshop stack already streams these logs to Amazon S3 through Amazon Data Firehose (formerly Kinesis Data Firehose), so you can query them with SQL in Amazon Athena.

### Content

4.1 [Investigate AWS WAF Logs](./4.1.md)\
4.2 [Block the Mystery Test](./4.2.md)\
4.3 [Insert Custom HTTP Request Header](./4.3.md)

### Logging configuration

To see where the logs go, open the **Logging and metrics** tab of the web ACL.
![Logging and metrics tab of the web ACL with logging enabled to a Data Firehose stream](@site/docs/img/4/logging-and-metrics.png)

The data schema is in [AWS Glue](https://us-east-1.console.aws.amazon.com/glue/home?region=us-east-1#/v2/data-catalog/tables).
![AWS Glue database with the waf_access_logs table](@site/docs/img/4/glue-database.png)

![Details of the waf_access_logs table](@site/docs/img/4/glue-table.png)

The table has this schema:
![Schema of the waf_access_logs table with its 13 columns](@site/docs/img/4/table-schema.png)

The `httprequest` column has this structure:

```json
{
  "httprequest": {
    "clientip": "string",
    "country": "string",
    "headers": [
      {
        "name": "string",
        "value": "string"
      }
    ],
    "uri": "string",
    "args": "string",
    "httpversion": "string",
    "httpmethod": "string",
    "requestid": "string"
  }
}
```
