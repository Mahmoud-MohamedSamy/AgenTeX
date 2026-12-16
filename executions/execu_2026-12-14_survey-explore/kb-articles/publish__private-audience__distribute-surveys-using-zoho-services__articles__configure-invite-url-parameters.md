# Configure Invite URL Parameters

## Overview

Add parameters to your invite URL to pass respondent details such as name, ID, or email directly to the survey. This helps pre-fill survey fields and track responses by individual respondent. Use merge tags from your email service to assign parameter values dynamically.  

### How to configure invite URL parameters

1. Select the survey and click **Builder** option from the left pane.   
2. Go to the **Publish** tab.  
3. Click **Add New Collector** .  
4. In the **Email Invites by Zoho Services** section, click **Continue** .  
5. In the Zoho CRM/ Recruit/ Campaigns/Desk/SalesIQ/Billing sub-section, click **Create**.
6. Click **Create** in the Inline Email section.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694aef155ffdc0ee899e10b8b55a1fffbadf3571973c2e23b5505d710be0279ba9bc42f2166583db52d35fb8bed54fead35?inline=true)

1. Select a question from the Question dropdown.  

![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d74683699694626bc12c9037658c242af33a0ed6308ce8600bebd06198f2864c6e96da7fce1505757c71a671401e6310cc78adf14fc9?inline=true)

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
![](https://desk.zoho.in/galleryDocuments/edbsn30939f42afba7b74a416d7468369969413c39f5e7c24dad694a289774ddda9f1f135ec5c4f7777d3ded89c502106df5ab1b483a5c8424f57c9eb093ddc4a6a98?inline=true)

1. Click **Copy** to copy the survey question.   
2. Click **Copy HTML** to copy the HTML code generated.  
3. Click **Configure \& Regenerate** to add parameters or change the survey question to be embedded and regenerate the code again.  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  
Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating)(Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

