# Distribute Surveys as an Inline Email via Zoho Recruit

## Overview

Inline email allows you to embed a question from your survey in an email. Select a question, and you can distribute the survey over email using an HTML snippet that works with any email marketing software. Selecting an answer from the email takes your respondent to the live form URL. You can also add custom variables within the HTML code to identify the respondents.  

### How to distribute surveys as an inline email via Zoho Recruit

1. Select the survey and click **Builder** option from the left pane.   
2. Go to the **Publish** tab.  
3. Click **Add New Collector** .  
4. In the Email Invites by Zoho Services section, click **Continue** .  
5. In the Zoho Recruit sub-section, click **Create** .   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d746836996941ab36a16c3e272ff49408e38fc76e09aa6bf0064e3980ace73c164b28b907e3c1024fc19a334a44fdb72f440f2e69111?inline=true)

1. In the Inline Email section, click **Create**.

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d7468369969420220c84378a5ab9997a78ad8f8b6206b0b36faa3d0c35eefd7a8b0e8ab429eb9254e4d871daf5d2a396a2a39fa03f09?inline=true)

1. Select a question from the **Question dropdown** .  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d7468369969433101c4a0c75ff30ffb7f054bc734787658b7583b50ba936cd3fe539917fd6f80cbdce445421448cd86486f91ad0e064?inline=true)  
1. Add a name in the Parameter name field. If you haven't created any custom variables yet, click **Create Custom Variables** . The custom variables you create will get listed here. For example, if you want to send the updated records to a contact module, you need to create a custom variable "zs_contacts" and set direct value to ${Contacts.Contact Id}.  
2. Select a **parameter value** appropriate to the [parameter name](https://help.zoho.com/portal/en/kb/survey/faq/advanced-options/articles/what-is-a-dynamic-parameter) you selected. You can select **Direct value** and enter more merge tags as parameter values as well.  
3. Click **+** to add parameters.  
4. Click **X** to delete a parameter.  
5. Click **Generate HTML** . The HTML is generated.  
6. The question preview is available in the Inline Email section.

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
Zoho Survey supports standard merge tags as parameter values for each of these email distribution services. However, all of these services will have more merge tags that you can insert in the templates by using direct value. These merge tags will be replaced with the parameter values assigned to the custom variables. For example, take a look at the list of merge tags [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/customize-crm-account/customizing-templates/articles/standard-merge-fields) and [Zoho Campaigns](https://help.zoho.com/portal/en/kb/campaigns/user-guide/settings/merge-tags/articles/predefined-merge-tags#How_to_add_merge_tags_in_your_email_campaign)support.  
If you have only one question in your survey, you can select Settings \> [Skip the first page if all the questions are prepopulated](https://help.zoho.com/portal/en/kb/survey/design/settings/articles/survey-settings#To_skip_the_first_page_if_all_the_questions_are_prepopulated) checkbox to prevent your respondents from getting redirected to a new page to submit their response.  
![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694fc4717e2f04ec22c75e4737730db1e75b352e5747ea5e9ccd23b49abc17b65318dc44e1218dd98bcc5efe710f5ead08e?inline=true)

1. Click **Copy** to copy the survey question.  
2. Click **Copy HTML** to copy the HTML code generated.  
3. Click **Configure \& Regenerate** to add parameters or change the survey question to be embedded and regenerate the code again.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating)(Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

