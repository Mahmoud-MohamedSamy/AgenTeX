# Create Custom Variables for URL Parameters

## Overview

Define custom variables to capture and store URL parameter values passed into your survey. Use these when the parameter you need is not available in the default dropdown list. Custom variables can store text, email, number, date, or choice values.  

### How to create custom variables for URL parameters

1. Select the survey and click **Builder** option from the left pane.   
2. Go to the **Publish** tab.  
3. Click **Add New Collector.**   
4. In the Email Invites by Zoho Services section, click **Continue** .  
5. In the Zoho CRM/ Recruit/ Campaigns/Desk/SalesIQ/Billing sub-section, click **Create** .  
6. Click **Create** in the Inline Email section.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694376d2daaebc0f54610ee5511cae07e328554b226409601e3743f202cf68b9cbab767b7b29357b4082638104546ea3ff5?inline=true)

1. Select a question from the **Question dropdown.**   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d746836996942c703d4052d74d1f375d1d15d56e259e97b65b78d7b53635ee8ec92577373ee6b29a1d2df52048a42f75fe57570a697b?inline=true)

1. Click **Create Custom Variable.**   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694ff388ff41ccfc8381dbf360d7a90c56f0b3be2d4d9e1f3024e3dd91d6e986b9824d290ce04a95f8e5436e74882105836?inline=true)

1. The custom variable window is displayed.   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694f23c3ebb72f58c6df20c94e3612ae5da00ef36d78cc14176518f1d1d342a58caae9ec4b8dfce90fbef0179c4f3cabbef?inline=true)

1. Enter the URL parameter name in the URL Parameter box. This field name should be the same as the variable name in the URL when sending out your survey. Read about [dynamic parameters](https://help.zoho.com/portal/en/kb/survey/faq/advanced-options/articles/what-is-a-dynamic-parameter).  
2. Enter a description for the custom variable in the **Label** field.  
3. Select the type of variable you'd like to use from the Type dropdown list:  
   1. Text  
   2. Email  
   3. Number  
   4. Choice: In the Options box, type in the choices (one per line). At least two options are required to save the variable.  
   5. Date  
4. Click**Save Variable.**   
5. The custom variables you create will get listed here.   

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694b752aba591c439bbda1df388fe816cdcb3c02cca933c0855637c4f8fb805538cced404282e7fb36d55e74abf53347db9?inline=true)

1. For example, if you want to send the updated records to a contact module, you need to create a custom variable "zs_contacts" and set direct value to ${Contacts.Contact Id}.  
2. Click **Generate HTML.**   
3. The question preview is available in the Inline Email section.   

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
Zoho Survey supports standard merge tags as parameter values for each of these email distribution services. However, all of these services will have more merge tags that you can insert in the templates by using direct value. These merge tags will be replaced with the parameter values assigned to the custom variables. For example, take a look at the list of merge tags [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/customize-crm-account/customizing-templates/articles/standard-merge-fields) and [Zoho Campaigns](https://help.zoho.com/portal/en/kb/campaigns/user-guide/settings/merge-tags/articles/predefined-merge-tags#How_to_add_merge_tags_in_your_email_campaign)support.  
If you have only one question in your survey, you can select Settings \> [Skip the first page if all the questions are prepopulated](https://help.zoho.com/portal/en/kb/survey/design/settings/articles/survey-settings#To_skip_the_first_page_if_all_the_questions_are_prepopulated) checkbox to prevent your respondents from getting redirected to a new page to submit their response.  
![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694effc6f105c3cb69a0d93a92d211f46deea466ea4cf85862ef1f044e777768e37df85943df574ccfbdff99df1319d74cf?inline=true)

1. Click **Copy** to copy the survey question.   
2. Click **Copy HTML** to copy the HTML code generated.  
3. Click **Configure \& Regenerate** to add parameters or change the survey question to be embedded and regenerate the code.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating)(Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

