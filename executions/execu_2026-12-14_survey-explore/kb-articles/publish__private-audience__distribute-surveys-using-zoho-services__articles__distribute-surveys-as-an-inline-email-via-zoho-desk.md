# Distribute Surveys as an Inline Email via Zoho Desk

## Overview

Inline email allows you to embed a question from your survey in an email. Select a question, and you can distribute the survey over email using an HTML snippet that works with any email marketing software. Selecting an answer from the email takes your respondent to the live form URL. You can also add custom variables within the HTML code to identify the respondents.   

### How to distribute surveys as an inline email via Zoho Desk

1. Select the survey and click **Builder** option from the left pane.   
2. Go to the **Publish** tab.   
3. Click **Add New Collector** .  
4. In the Email Invites by Zoho Services section, click **Continue** .  
5. In the Zoho Desk sub-section, click **Create** .   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694eb2deda02679787bec07492f0104ea4cc45f1535df5033e5199a9b653fd163617df2262bbb264dba7c7e1b219dd27dab?inline=true)

1. Click **Create** in the Inline Email section.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694be1cd4133036ea2526c9be6b372857de729b934ccb4679d819846e3e0dddf24bfd61fd36268301fa125661311fdca068?inline=true)

1. Select a question from the Question dropdown.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d746836996946e4314aca52bc362fdfead1eb5ee47b06f91e1a99de98d692ce5f132f0422cb4358ae712f3715b62a6741d09414a6846?inline=true)  
1. Add a name in the **Parameter name** field. If you haven't created any custom variables yet, click **[Create Custom Variables](https://help.zoho.com/portal/en/kb/survey/publish/private-audience/email-invites-by-zoho-services/articles/create-custom-variables-for-url-parameters)** . The custom variables you create will get listed here. For example, if you want to send the updated records to a contact module, you need to create a custom variable "zs_contacts" and set direct value to ${Contacts.Contact Id}.  
2. Select a **parameter value** appropriate to the parameter name you selected. You can select **Direct value** and enter more merge tags as parameter values as well.  
3. Click **+** to add parameters.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694b91f9b0ab275b20a771d2b53a53b8207c1bb55be435ae1bb3a0a34f7cc086193f9699524fe069e0085da7cd398bfc097?inline=true)

1. Click **X** to delete a parameter.  
2. Click **Generate HTML** .  
3. The question preview is available in the Inline Email section.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
Zoho Survey supports standard merge tags as parameter values for each of these email distribution services. However, all of these services will have more merge tags that you can insert in the templates by using direct value. These merge tags will be replaced with the parameter values assigned to the custom variables. For example, take a look at the list of merge tags [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/customize-crm-account/customizing-templates/articles/standard-merge-fields) and [Zoho Campaigns](https://help.zoho.com/portal/en/kb/campaigns/user-guide/settings/merge-tags/articles/predefined-merge-tags#How_to_add_merge_tags_in_your_email_campaign)support.  
If you have only one question in your survey, you can select Settings \> [Skip the first page if all the questions are prepopulated](https://help.zoho.com/portal/en/kb/survey/design/settings/articles/survey-settings#To_skip_the_first_page_if_all_the_questions_are_prepopulated) checkbox to prevent your respondents from getting redirected to a new page to submit their response.  
![](https://desk.zoho.in/galleryDocuments/edbsn411e2ff2aeb119dec334f1739fb78a3aaabe98bb96c8309fb17e5214e06378b5ac6612ed513a8db060a6c0f6c4bece59ff6f439fb8eab47948728e09938d72c6?inline=true)

1. Click **Copy** to copy the survey question.  
2. Click **Copy HTML** to copy the HTML code generated.  
3. Click **Configure \& Regenerate** to add parameters or change the survey question to be embedded and regenerate the code.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating)(Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

