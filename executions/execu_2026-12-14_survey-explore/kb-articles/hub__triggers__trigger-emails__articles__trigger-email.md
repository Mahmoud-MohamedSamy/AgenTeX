# Trigger Email Notifications

Triggers are actions or workflows that you can create from within Zoho Survey. Zoho Survey currently supports three triggers, Trigger Emails, Trigger Functions, and Webhook. You can set up automated email notifications for every survey response or only when a respondent answers your survey in a certain way. You can also send the user's score, total score, and the percentage of the total score for each question and page in an email notification by using the [scoring](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/scoring/articles/scoring) feature.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a3a7b4a914a393b4e12cf2e2fa2d98bf6fc440e00f5472db16f76c4ff681fe4e31933a331b640226a68dfe539fca5146?inline=true)  

### To create an email trigger:

1. Click the *Hub* tab.   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv67995f4bbaef4041b6c7ccade3421d78)  
2. Click the *Triggers* section.   
   ![triggers](https://www.zohowebstatic.com/sites/default/files/survey/help/triggers2x.png)  
3. Click **Create** in the *Trigger Emails* section.   
   ![trigger-emails-create](https://www.zohowebstatic.com/sites/default/files/survey/help/trigger-emails-create2x.png)  
4. Your default email address will be displayed in the *From* box. Click the dropdown to select another user from your currently selected department. To add another email in the *From* box, click the down arrow next to the *From email address* and click**Add Email** . You'll be taken to the accounts page, where you can add more email addresses.   
5. Reload the page to update your list of email addresses.
6. Type the name of the sender in the *Sender name* field.   
7. In the *To* box, type the email addresses where you want to send trigger emails. Separate the addresses with commas. If you have an email question in your survey, you don't have to type in email addresses manually---insert them as variables in the *To* box.   
8. In the *Cc* box, type the email addresses where you want to send the trigger emails in *Cc* if required. Separate the addresses with commas. If you have an email question in your survey, you don't have to type in the email addresses manually-insert manually---insert them as variables in the *Cc*box.
   9. Add a subject for the trigger email in the *Subject* box. You can also personalize the subject by selecting the [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) from the Insert Variable dropdown. For example, if you insert the Zoho CRM variable First Name, the subject line "{First Name}, you've got feedback!" appears as "Alex, you've got feedback!" in the email.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnfae24bb8fde7e3dfbda236a0f2b3447ea254c37f19e7c4443e2a68a5ec4d2594a2eb134e5a7facb6ad2d063696272eba5244e2596bf7483402a853708e141fa5?inline=true)
   1. Click **Respondent's score (percentage)** to send the percentage of the total score.   
   2. Click **Respondent's score (value)** to send only the user's score.   
   3. Click **Survey total score** to send the total score.   
   4. Click **Page\> Respondent's score (percentage)** to send the percentage of the total score for a particular page.   
   5. Click **Page\> Respondent's score (value)** to send the user's score for a particular page.   
   6. Click **Page total score** to send the total score for a particular page.   
10. Click **Plain text** to write an email without any formatting. You can switch back to the default mode by clicking Rich text  
11. Click Plain Text to write an email without any formatting. You can switch back to the default mode by clicking **Rich Text** .  
12. Fill in the body of the email. You can insert [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) here as well. In the **Insert Variable** dropdown, if you select **All Responses** , the trigger email will contain all the responses that the respondent has submitted. You can also send the details of the score for each question and page by using the insert variable feature.  
13. Select**Attach** the individual's response as PDF if you want to send the individual responses along with the email. In addition you can also enable the user to download a copy of their responses in any of the languages added in the Settings.   

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5741f67d809828ab51e5778007049a116b1a87ae375dd1877a1705de429f860f05b12cb44e7a93ed996eab6d8dd8e41725?inline=true)lick Save Trigger  

### To personalize the content of your triggered email:

1. Click the *Hub* tab.
2. Click the **Triggers** section.
3. Click **Create** in the *Trigger Emails* section.
4. After filling in the *From* , *Sender name* , *To* , and *Subject* fields, you can write the body for the trigger email. You can also [select a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) from the *Insert Variable* dropdown and personalize the content. For example, you can insert a variable called Name and say, "Hello \<name of the respondent\>!".
5. Click **Plain text** to write an email without any formatting. You can switch back to the default mode by clicking**Rich text** .   
6. Select **Attach the individual's response as PDF** if you want to send the individual responses along with the email.  
7. Click **Save Trigger** .   

### To set up an automated email to respondents who have given specific answers:

1. Click the *Hub* tab and select **Triggers** .  
2. Click **Create** in the *Trigger Emails* section.  
3. Click **Add Condition** to set a condition to send an email based on the answer to a particular question.  
4. Click + to add multiple conditions.  

   |-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   | **Note** : Multiple conditions work in a pattern similar to this: (((((C1 and/or C2) and/or C3) and/or C4) and/or C5) and/or ...) where C1, C2, C3, ... are conditions. |

   1. Select a question from the *If* dropdown list.   
   2. Set a condition for the selected question.  
      ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/ao-11-survey2x.jpg)   
   3. In the *Operand* box, type in the answer for the condition you've set. When the user submits their response, and if the question meets the conditions you've set, an email will be sent to the respondent. You can apply multiple [logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic) options in an email trigger.  
   4. Click X to remove conditions.  
   5. Click And/Or to connect multiple conditions.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575542357bd780d173a65ec16eba3eb356f5bad1b913d4b595160e7d7efdda6731cebf8e315d0e030eaf2c345637ee18a0?inline=true)  

### To edit the condition pattern:

1. After adding logic conditions, click **Edit** in the *Condition Pattern* section. The *Condition Pattern* section will appear only if you add more than two conditions.  
2. Edit the condition IDs (C1, C2, C3...) and **And/Or** , as required.  
3. Click **Apply** . Any changes made in the *Condition Pattern* section get reflected in the *Condition* section, and vice versa.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57acc9d175f471ffc2709d86cbf06d72be40a534a20cca8e22482b67f697de7ce69df95591d01ff8a125f4a06949d4a515?inline=true)  

### To edit an existing email trigger:

1. Click the *Hub* tab.
2. Click **Manage** in the *Triggers* section.
3. Hover over the trigger you want to edit and click ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/ao-4-survey2x.png) .   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b8c7350fab83e30867eea6c8d708363e9e05f82cbeb2270aa9b724e3d46a2f9eeb6f5045d4eb504268b3997d4431eb77?inline=true)  
4. Make the necessary changes and click **Save Trigger** .   

### To delete an email trigger:

1. Click the **Hub** tab.
2. Click **Manage** in the *Triggers* section.
3. Hover over the trigger you want to delete and click ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/ao-5-survey2x.png) .   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57134a8baac16879688c1ca997c312d355f56c5c85ca5bebfd8a4f0d7a63d24937da07699e9d64c598579b4ef42c01b50b?inline=true)  

### To personalize the subject of your triggered email:

1. Click the *Hub*tab.
2. Click**the Triggers**section.
3. Click **Create** in the *Trigger Emails*section.
4. After filling in the *From* , *Sender name* , and *To* fields, you can add a subject for the trigger email in the *Subject* box. You can also [select a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) from the *Insert Variable* dropdown and make it the subject. For example, you can insert a variable called Name and say "\<name of the respondent\>, you've got feedback!"   
   1. Click **Respondent's score (percentage)** to send the percentage of the total score.   
   2. Click **Respondent's score (value)** to send only the user's score.   
   3. Click **Survey total score** to send the total score.   
   4. Click **Page\> Respondent's score (percentage)** to send the percentage of the total score for a particular page.   
   5. Click **Page\> Respondent's score (value)** to send the user's score for a particular page.   
   6. Click **Page total score** to send the total score for a particular page.   
5. Click **Plain text** to write an email without any formatting. You can switch back to the default mode by clicking**[Rich text](https://help.zoho.com/portal/en/kb/survey/question-types/general/articles/questions-general-features#Rich_Text_Editor)** .   
6. Click **Save Trigger** .   

### To change the 'From' email address:

1. Click the *Hub* tab.
2. Click the **Triggers** section.
3. Click **Create** in the *Trigger Emails* section.
4. Your default email address will be displayed in the *From* box. Click the dropdown to select another user from your currently selected department. To add another email in the *From* box, click the down arrow next to the *From email address* and click **Add Email** . You'll be taken to the accounts page, where you can add more email addresses.   
5. Reload the page to update your list of email addresses.   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5700ab6f07cb79359a65b8eac4094a50eaa3c2da7ec8a503280d2d4f2ee304b0913b4ba86c350a95074d1f1ce8cc8e067a?inline=true)  

### **To add sender email address:**

1. In your survey application, click on the **Profile** .

<!-- -->

2. Click **Manage Portal** .

<!-- -->

3. Select *Sender Email Authentication* on the left pane.

<!-- -->

4. Click **Add** .

<!-- -->

5. Enter the required email addresses in the *Email Address* textbox.

<!-- -->

6. Click **Save** to receive verification emails in the email address you have provided.

<!-- -->

7. To verify your email addresses, log in to your email client and open the verification email sent by Zoho Survey.

<!-- -->

8. Click the **Accept** button in the email to complete the verification process.

<!-- -->

9. Once verified, you will find your sender address listed under the **Sender Email Authentication** tab and the domain listed under the **Domain Authentication** tab.

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)

**Note**  

1. Verified emails will be listed under Trigger Emails.  
2. Verified and domain-authenticated emails will be listed under Email Distribution.

### To set up an automated email:

1. Click the *Hub*tab.
2. Click the **Triggers** section.
3. Click **Create** in the *Trigger Emails*section.
4. After filling in the *From* , *Sender name* , *To* , and *Subject* of the email, you can fill in the body of the email. You can [insert a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) here as well. In the*Insert Variable* dropdown, if you select **All Responses** , the trigger email will contain all the responses that the respondent has submitted. You can also send the details of the score for each question and page by using the [insert variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) feature.   
5. Click **Save Trigger** .   
   ![add score in email subject](https://www.zohowebstatic.com/sites/default/files/survey/trigger-emails-detailed-2x.png)  

<br />

<br />

<br />

