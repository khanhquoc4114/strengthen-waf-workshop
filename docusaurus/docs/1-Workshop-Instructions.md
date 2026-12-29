---
title: "Workshop Instructions"
sidebar_label: "1. Workshop Instructions"
sidebar_position: 1
---

This is a level 300 workshop that takes about 2 hours. Do modules 2, 3 and 4 in order, because later labs use the rules and logs created by earlier ones. Module 5 is optional. Always finish with [module 6](./6.md) to clean up.

### Introducing AWS WAF

**AWS WAF** inspects the HTTP(S) requests sent to your web applications and APIs, and lets you decide which ones get through. This keeps common attacks from taking an application down or using up its resources.

It works as one layer among your other security controls. Ready-made rules cover many OWASP Top 10 risks, including [SQL Injection](https://owasp.org/www-community/attacks/SQL_Injection) and [Cross Site Scripting](https://owasp.org/www-community/attacks/xss/). For anything specific to your application, you write your own rules.

![How AWS WAF works: a raw request passes through the rules and rule groups of a web ACL before it reaches the associated resource](@site/docs/img/1/how-waf-works.png)

### Prerequisites

- An AWS account you are allowed to create resources in.
- A Bash shell with `curl` and the AWS CLI, configured with credentials for that account.
- The US East (N. Virginia) Region, `us-east-1`. The web ACL protects a CloudFront distribution, so it appears in the AWS WAF console under **Global (CloudFront)**.

### Levels

| Level | Meaning                                                  |
|-------|----------------------------------------------------------|
| 100   | Introductory: overview of a service and its features     |
| 200   | Intermediate: basic knowledge of the service is assumed  |
| 300   | Advanced: hands-on experience with the service is assumed |
| 400   | Expert: combines several services in a complex solution  |

### Available labs

#### Preparation
| Module | Topic                           | Level | Services                |
|--------|---------------------------------|-------|-------------------------|
| 2.1    | Deploy the workshop environment | 300   | CloudFormation, S3      |
| 2.2    | Assess the web application      | 300   | CloudFormation, AWS WAF |

#### Remediate
| Module | Topic                                                | Level | Services |
|--------|------------------------------------------------------|-------|----------|
| 3.1    | Implement Basic Protection using AWS Managed Rules   | 300   | AWS WAF  |
| 3.2    | Secure Paths using Custom Rules                      | 300   | AWS WAF  |
| 3.3    | Monitor Bot Traffic Patterns                         | 300   | AWS WAF  |
| 3.4    | Block Bad Bots using Custom Rules                    | 300   | AWS WAF  |
| 3.5    | Control Bot Traffic Rates and Send Custom Responses  | 300   | AWS WAF  |
| 3.6    | Protect APIs with Request Body Parsing               | 300   | AWS WAF  |

#### Monitor
| Module | Topic                             | Level | Services        |
|--------|-----------------------------------|-------|-----------------|
| 4.1    | Investigate AWS WAF Logs          | 300   | Athena, AWS WAF |
| 4.2    | Block the Mystery Test            | 300   | Athena, AWS WAF |
| 4.3    | Insert Custom HTTP Request Header | 300   | AWS WAF         |

#### Optional
| Module | Topic                                           | Level | Services                 |
|--------|-------------------------------------------------|-------|--------------------------|
| 5.1    | Create a CloudWatch Alarm for an AWS WAF Metric | 300   | CloudWatch, SNS, AWS WAF |
| 5.2    | Review the WAF Bot Dashboard                    | 300   | AWS WAF                  |
| 5.3    | Protect a Web Form Using CAPTCHA                | 300   | AWS WAF                  |
