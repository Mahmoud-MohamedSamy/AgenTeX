# Inline Email

Inline emails work perfectly when you want to embed a question from your survey in an email. Select a question, and you can distribute the survey over email with the help of an HTML setup that works with any email marketing software. Selecting an answer from the email takes your respondent to the live form URL. You can also add custom variables within the HTML code to identify the respondents.   
Read on:  

1. [Creating an inline email](https://help.zoho.com/portal/en/kb/survey/launch/inline-email/articles/inline-email#To_create_an_inline_email)
2. [Preview](https://help.zoho.com/portal/en/kb/survey/launch/inline-email/articles/inline-email#Preview)  
3. [Reconfigure](https://help.zoho.com/portal/en/kb/survey/launch/inline-email/articles/inline-email#Reconfigure)  
4. [Restrictions](https://help.zoho.com/portal/en/kb/survey/launch/inline-email/articles/inline-email#Restrictions)
5. [Supported Questions](https://help.zoho.com/portal/en/kb/survey/launch/inline-email/articles/inline-email#Supported_Questions)  

![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcve6f11886e66b46a793ff51f3b06eb6e0)  

### To create an inline email:

1. Open a survey you have created, then click the *Launch* tab.  
2. Click **Inline Email** on the left pane.  
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvf5eafc81e7554b758c6a4bd19e3453ab)  
3. Select a question from the *Question* dropdown list.  
4. Select a service to distribute your survey over email in the *Email distribution service* dropdown list.  
5. Add a parameter name in the *Parameter name* field. If you haven't created any custom variables yet, click **Create Custom Variables** to create one. The custom variables you create will get listed here. For example, if you'd like to send the updated records to a contact module, you need to create a custom variable "zs_contacts" and add direct value as ${Contacts.Contact Id}.  
6. Select a parameter value appropriate to the [parameter name](https://help.zoho.com/portal/en/kb/survey/faq/advanced-options/articles/what-is-a-dynamic-parameter) you selected. You can select **Direct value** and enter more merge tags as parameter values as well.
   1. Click **+** to add more parameters.  
   2. Click **X** to delete a parameter.
7. Click**Generate HTML** .  
8. Click **Copy** in the *HTML embed* section to copy the code generated.  
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv48c61914e44447db8e06291bbfa8d164)  

<br />

<br />

|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Notes** 1. We support standard merge tags as parameter values for each of these email distribution services. However, all these services will have more merge tags that you can insert in the templates by using direct value. These merge tags will get replaced with the parameter values assigned to the custom variables. For example, take a look at the list of merge tags [Zoho CRM](https://help.zoho.com/portal/en/kb/crm/customize-crm-account/customizing-templates/articles/standard-merge-fields) and [Zoho Campaigns](https://help.zoho.com/portal/en/kb/campaigns/user-guide/settings/merge-tags/articles/predefined-merge-tags#How_to_add_merge_tags_in_your_email_campaign) support. 1. If you have only one question in your survey, you can select Settings \> [Skip the first page if all the questions are prepopulated](https://help.zoho.com/portal/en/kb/survey/design/settings/articles/survey-settings#To_skip_the_first_page_if_all_the_questions_are_prepopulated) checkbox to avoid your respondents from getting redirected to a new page to submit their response. |

<br />

## Preview

You can see a preview of the inline email you just created in the Preview section.  
![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv7f8a613416f342738d422428ed19cdbb)  

## Reconfigure

Click **Reconfigure** in the*Generated HTML* section if you want to generate the HTML code again.  
![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv8045475fa2cd43d6b7fee7f3135a4f49)  

## Restrictions

You can use the *[Restrictions](https://help.zoho.com/portal/en/kb/survey/launch/security/articles/security#Restrictions)* section within the *Launch* tab to apply various restrictions, such as [preventing multiple responses](https://help.zoho.com/portal/en/kb/survey/launch/security/articles/security#To_prevent_multiple_responses) and [setting a response limit](https://help.zoho.com/portal/en/kb/survey/launch/security/articles/security#To_limit_the_number_of_responses_collected_for_your_survey).  
![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvbd775668a561499cbe7ea813d4ba3ea9)  

## Supported Questions

Inline email only supports a specific set of questions to be embedded in an email: [Multiple Choice (one answer and many answers)](https://help.zoho.com/portal/en/kb/survey/question-types/multiple-choice/articles/multiple-choice-question-one-answer-many-answers), [Rating Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating) (Star, Likert, and Weighted choice), [Dropdown](https://help.zoho.com/portal/en/kb/survey/question-types/dropdown/articles/dropdown), [Boolean (Yes/No)](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types/boolean-yes-no/articles/boolean-yes-no), and [Net Promoter Score](https://help.zoho.com/portal/en/kb/survey/question-types/net-promoter-score/articles/net-promoter-score).

