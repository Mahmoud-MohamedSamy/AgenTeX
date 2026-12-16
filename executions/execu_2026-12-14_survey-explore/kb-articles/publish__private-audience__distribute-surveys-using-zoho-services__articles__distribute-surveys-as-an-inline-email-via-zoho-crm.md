# Distribute Surveys as an Inline Email via Zoho CRM

## Overview

Inline email allows you to embed a question from your survey in an email. Select a question, and you can distribute the survey over email using an HTML snippet that works with any email marketing software. Selecting an answer from the email takes your respondent to the live form URL. You can also add custom variables within the HTML code to identify the respondents.  

### How to distribute surveys as an inline email via Zoho CRM

1. Select the survey and click **Builder** option from the left pane.   
2. Go to the **Publish** tab.   
3. Click **Add New Collector** .  
4. In the Email Invites by Zoho Services section, click **Continue** .  
5. In the Zoho CRM sub-section, click **Create** .   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694b4349f7a4624c684505e4279b3b7a6b31f46e808e536aec8bedd270adee9a1b8df523900e398487876ba3a8a09e7f03c?inline=true)

1. Click **Create** in the Inline Email section.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d746836996947d67ca7d6aa2d5e00a75eadb3925752bece19de8bfbed82e8566b741164bf18c84d7f3656a0d193a6a0beeca798300eb?inline=true)

1. Select a question from the **Question dropdown** .  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d7468369969441d2a1759044efaf52ed0744f1d87c43c761bec3f4dfb5485ee4c0f92b0b11685c9d439c7b08c61580a61c1ebd4e967f?inline=true)  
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
![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d7468369969467ce2c5c7ef41ba4d881abcf2157abe4d1b44b28de711bb3642268c4bc3c56e5f40043bda8d730385d77e30679349f83?inline=true)

1. Click **Copy** to copy the survey question.  
2. Click **Copy HTML** to copy the HTML code generated.  
3. Click **Configure \& Regenerate** to add parameters or change the survey question to be embedded and regenerate the code.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating)(Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

