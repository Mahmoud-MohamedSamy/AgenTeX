# Custom V​ariables

Zoho Survey offers the following advanced features that take your surveying experience to a new level.  

1. Custom Variables  
2. [Scoring](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/scoring/articles/scoring)
3. [Invite Reviewer](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/invite-reviewer/articles/invite-reviewer)  
4. [Share Survey](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/share-survey/articles/share-survey)
5. [Send Copy](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/send-copy/articles/send-copy)
6. [Transfer Survey](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/transfer-survey/articles/transfer-survey)
7. [Export as PDF](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/export-as-pdf/articles/export-as-pdf)
8. [Print Survey](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/print-survey/articles/print-survey)

Using custom variables allows you to include information about a respondent in the survey without making the respondent answer those questions. In other words, it helps avoid asking for information that you already know. For example, imagine that there's a question in the survey that asks for the respondent's email. If you remove the [email question](https://help.zoho.com/portal/en/kb/survey/question-types/textbox/articles/textbox#Email) from the survey but still need the respondent's email address, you can add a custom variable, and the email address will also show up in the survey reports. By extension, if you already know your respondents you can use custom variables and [piping](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Piping) to [auto-fill](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill) questions on your survey.

### To add a custom variable in your survey:

1. Click **Advanced Options** on the upper-right side of the survey builder.  
2. Click **Custom Variables** .  
3. Complete the *URL Parameter* box. Make sure you remember what you write in this field because you'll need to use exactly the same variable name in the URL when sending out your survey. [Read on dynamic parameters here](https://help.zoho.com/portal/en/kb/survey/faq/advanced-options/articles/what-is-a-dynamic-parameter).  
4. Enter a description for the custom variable in the *Label* box.  
5. Select the type of variable you'd like to use from the *Type* dropdown list:  
   1. Text  
   2. Email  
   3. Number  
   4. Choice: In the *Options* box, type in the choices (one per line). At least two options are required to save the variable.
6. Click **Save Variable** .  

### To test the custom variable:

1. Copy the survey link from the *[Launch](https://help.zoho.com/portal/en/kb/survey/launch)* tab.  
2. Paste the URL in a new tab.  
3. Add *?email=\<email address of the respondent or any other variable\>* to the URL. The survey will open and this email address will be recorded along with the user's responses. Any number of custom variables can be added to a survey URL by separating the variables by an ampersand (\&). For example, *[https://surveylink?var1=\[value\]\&var2=\[value2\]\&var3=\[value3](https://surveylink/?var1=[value]&var2=[value2]&var3=[value3)\]* .  
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5794f66f79b5d0afa67e6079acab06cdb344d11f47bbadfad01ddc405d28509cd927c796f85263f48c60a5b62b635ddcfe?inline=true)  

### To edit an existing custom variable:

1. Click **Advanced Options** on the upper-right side of the survey builder.   
2. Click **Custom Variable** .   
3. Hover over the custom variable you want to edit and click ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/ao-4-survey2x.png).   
4. Edit the *URL Parameter* and*Reports' Label* boxes as needed.   
5. Click **Save Variable**.

### To delete a custom variable:

1. Click **Advanced Options** on the upper-right side of the survey builder.   
2. Click **Custom Variable** .   
3. Hover over the custom variable you want to delete and click ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/ao-5-survey2x.png).   

<br />

## Custom Variable in Piping

You can use these custom variables while piping. If you already know the respondent of your survey, for example, you can personalize your survey by removing the Name question, and creating a custom variable instead.  

### To add a custom variable with piping:

1. Create a custom variable, such as a name.  
2. Add the variable name in the text of your question. Read more on [piping](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Piping).  
3. Copy the survey URL in the [*Launch*](https://help.zoho.com/portal/en/kb/survey/launch) tab.  
4. Paste the URL into a new tab.  
5. Add '*?name=\<name of the respondent'* to the URL. The question will automatically have the respondent's name filled in.  

<br />

## Merge Tags

You can merge tags from other applications so that they appear in your survey reports by using our integrations with [Zoho CRM](https://help.zoho.com/portal/en/kb/survey/integrations/zoho-crm/articles/zoho-crm), [Zoho Campaigns](https://help.zoho.com/portal/en/kb/survey/integrations/zoho-campaigns/articles/zoho-campaigns), or [MailChimp](https://help.zoho.com/portal/en/kb/survey/integrations/mailchimp/articles/mailchimp). While [distributing](https://help.zoho.com/portal/en/kb/survey/launch/distribution/articles/email-distribution) the survey with any campaign tool, custom variables can be defined as merge tags corresponding to the campaign tool. For example, [https://surveylink?var=$\[merge-tag](https://surveylink/?var=$[merge-tag)\]. Learn more about adding merge tags to your URL [here](https://help.zoho.com/portal/en/kb/zoho-campaigns/user-guide/settings/merge-tags). When respondents submit the survey, you will find custom variables and extended custom variables in your survey reports. Using multiple custom variables helps reduce the number of questions in your survey, making it look neat, while still gathering the information you need.  

## Custom Variable Logic

You can add a custom variable logic in a similar way you would add a display logic for questions. Read on [custom variable logic here](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Display_Logic).  

## Custom Variable in Trigger Emails

Read more on sending [personalised email triggers](https://help.zoho.com/portal/en/kb/survey/hub/triggers/trigger-emails/articles/trigger-email#To_personalize_the_content_of_your_triggered_email) using custom variables here.

