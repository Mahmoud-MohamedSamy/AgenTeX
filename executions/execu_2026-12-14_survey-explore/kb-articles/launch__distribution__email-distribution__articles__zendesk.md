# Zendesk

Integrating Zendesk with Zoho Survey empowers businesses to enhance their customer support and feedback collection processes. This seamless integration streamlines the process of sending surveys to customers after you've resolved their support tickets through Zendesk. Using scheduled email distribution, businesses can collect valuable insights, gauge customer satisfaction, and identify areas for improvement. This integration ensures a holistic approach to customer experience management, boosting efficiency and promoting stronger customer relationships with just a few clicks.  

### Use cases:

Suppose you run an e-commerce business and use Zendesk for customer support ticket management. You want to gather feedback from customers after their support tickets are resolved so you can continuously improve your support services. First, you set up Zendesk to manage customer support requests and tickets. Next, you integrate it with a survey. Once a support ticket is resolved, an automated email is sent to the customer thanking them for using your support services and politely asking for their feedback.  
The email includes a link to the Zoho Survey form where they can share their thoughts and suggestions.  

### To install the Zoho Survey app in your Zendesk account:

1. Log on to your Zendesk account.   
2. Search for Zoho Survey in the [Zendesk marketplace](https://www.zendesk.com/apps/support/zoho-survey/).   
3. Click **Zoho Survey** .   
4. Click **Install** .   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv60d6006897e6403e974c19cb93e24ada)   
5. Click **Install** . Zoho Survey will be installed in your Zendesk account. The app will be placed on the left pane for ease of use. ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv4de8f4c6422e4af18f42c58a03e46a53)   
6. Type a name in the *Title* field.   
7. Click **Enable role restrictions?** and select roles that can access your app.   
8. Click **Enable group restrictions?** and select groups that can access your app.   
9. Click **Install** .  
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv73064aaa933b4b89b5d4eecbef07661e)  
10. Click the app to open.   
    ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv79aa191c4cc1469a910b423bcae45ef8)  
11. Click **Authorize** .   
12. Click **Allow** to allow Zoho Survey to read and write all Zendesk user data.   

### To send a survey to your event attendees:

1. Log on to your survey app using your Zoho account. If you don't have a Zoho account already, sign up to use the app.   
2. Click **Create New**after opening the Zoho Survey app.   

3. Select a survey to send from the *Select a Survey*dropdown list.  

4. Select a collector from the *Collector*dropdown list.   

5. Click **Next**.   

6. Click on the *Templates*dropdown.   

   1. To select an existing email template, click **Select an existing email template**. Choose a template and click **Use Template**.  

   2. To save your current template for future use, click **Save as template**. From here, you can choose to overwrite an existing email template or create a brand new template.  

7. Enter the subject of your email in the *Subject*textbox. You can insert variables by clicking **Insert Variable**.  

8. To edit the email contents, click on **Edit Message**.  

   1. From here, you can edit the *Header* , *Body* , and *Survey Link* sections. Enter a title in the *Title* *N* *ame* textbox.  

   2. Click the **Background** **C** **olor** and **Font** **C** **olor** palettes in the *Header* section to adjust the colors of your template.  

   3. Enter the body of the email in the *R* *ich* *T* *ext* *E* *ditor* .  

   4. Set the survey link display type to **Button** formator **Question** **Embed** format.  

      1. If you choose Button:   

         1. Enter a button label in the *Button Label* textbox.  

         2. Click the **Background** **C** **olor** , and **Font** **C** **olor** palettes in the *Button* section to adjust the colors of the button name.  

      2. If you choose Question Embed:  

         1. Choose the question to be embedded in the dropbox.  

   5. Add a URL parameter by clicking **+ Add Parameter**. Then, enter the URL and select the value. Click **+** to add more parameters and **X** to delete a parameter.   

   6. Click the *Select* *V* *alue* dropdown and set the value. You can insert a direct value as a respondent variable by clicking **Edit**. For example, type "Organization" and under *Select* *V* *alue* , click **P** **aram-** **V** **alue** and enter "XYZ Inc." Make sure you have created a corresponding custom variable for "Organization" in the survey.  

   7. Select **Show "Powered by Zoho Survey"** in the footer, if you want the message displayed.   

   8. Click **O** **K** **.**   

9. Click **Next**.

10. ![Edit email template](https://www.zohowebstatic.com/sites/default/files/survey/email-distribution-new-survey1x.png)   
11. To send your email immediately, click **SEND NOW** under *Immediately*.  

12. To schedule the email, click **SCHEDULE** under *At Scheduled Time*. You can choose the date and time from their respective dropdowns to schedule the email.  

13. Select **Send Periodically** to send the email regularly over a defined period and set the interval. Select the start and end date on the *Start Date*and *End Date*calendars respectively.  

14. Click the *Set Interval*dropdown to select the interval and time at which the email invite should be sent out.   

15. If you want to set a custom interval, click **Custom Interval**and select the interval and date from the dropdown.  

16. Click **Schedule**.  

![](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)

|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Note**                                                                                                                                                                                                                                                                                          |
| * You can add up to 1,000 email addresses per batch for an email campaign (i.e. you can send 1,000 emails at a time). * Only verified domains in DKIM can be displayed as a "from" address. If the domain is not configured, the default "from"address will be "survey@invitation.zohosurvey.com" |

### To schedule an email invite or a reminder:

You can now automate an email distribution invite or a reminder to be sent out at a time you decide. [Learn more about it here](https://help.zoho.com/portal/en/kb/survey/launch/distribution/articles/email-distribution#Schedule_Email_Distribution).  

### To track your survey:

1. Click the survey you want to track from the list of published surveys.   
2. Click **Overview** to view the following details.  
   1. **Invites** - Displays the details of how many of your respondents have opened your invite, how many are yet to open it, if any email has been scheduled or bounced, or if someone has unsubscribed from your invite.   
   2. **Responses** - Displays the total number of responses, and the details of completed, partial, and disqualified responses.   
   3. **Invite History** - Displays the date and other details of each invite. Click **View** for a detailed history.   
      ![Email distribution overview](https://www.zohowebstatic.com/sites/default/files/survey/email-distribution-in-integration-survey2x.png)  
3. Click **Recipients** to see the following details.  
   1. **Search Recipients** - Search for a recipient by using keywords.   
   2. **Email** - Displays email addresses of the email invitees.   
   3. **Sent** - Displays whether your invite has been sent.   
   4. **Responded** - Displays the response status of your survey. If they have responded, click **View Response** . It will take you to the reports section where you can see detailed response details. You will also be able to track the respondent variables applied here.   
   5. **Filter** - Filter your recipients based on various parameters.   
      ![email distribution recipients](https://www.zohowebstatic.com/sites/default/files/survey/recipients-new-survey2x.png)  

### To edit the draft email invite:

1. Click on the Draft Saved tag on the email template and click ![](https://www.zohowebstatic.com/sites/default/files/edit-icon2x.png) to edit the default email template.  
2. Edit the contents of the email invite as described earlier and click OK.   
   ![Edit email template](https://www.zohowebstatic.com/sites/default/files/survey/email-distribution-new-survey2x.png)  
3. Make edits to the title of the email template, if any, in the *Title name* box. If you do not make any changes to the title, it will take the name of the survey by default.   
4. Click **Background color** and **Font color** palettes in the *Header* section to adjust them in the template.   
5. In the *Button name* field, make edits to the button name, if required.   
6. In the *Button URL* field, click **+ Add Parameter** , to insert the respondent variable from Zendesk into your survey.  
7. Type name, if, for example, you want to track the respondent's name.   
8. Click the *Select value* dropdown and select either first name or last name.   
9. Click **OK** . Similarly, you can also insert a direct value as a respondent variable. For example, type 'Organization' and in Select value, click param-value and enter "XYZ Inc". Make sure you have the corresponding custom variable for 'organization' created in the survey.  
10. Click**the Background color** , and **Font color** palettes in the *Button* section to adjust them in the button name.   
11. Select whether you want to show the default 'powered by Zoho Survey' option.   
12. Click **Save** .   
13. Click **Send**to distribute your survey through email. You can also save a draft version and send it later.

|----------------------------------------------------------------------------------------------------------------|
| **Note**                                                                                                       |
| You can add up to 1000 email addresses per batch in an email campaign i.e. you can send 1000 emails at a time. |

### To search if a Zendesk contact has answered your survey:

Click **Recipients** and select **Search Recipients** .   
![email distribution recipients](https://www.zohowebstatic.com/sites/default/files/survey/recipients-new-survey2x.png)  

### To filter your recipients:

You can filter your recipients based on the following parameters:   

1. All recipients   
2. No responses   
3. Partial responses   
4. Complete responses   
5. Disqualified responses   
6. Opened   
7. Unopened   
8. Unsubscribed   
9. Bounced   
10. Not sent   
11. Failed  

![email distribution recipients](https://www.zohowebstatic.com/sites/default/files/survey/recipients-new-survey2x.png)  

### To remove Zoho Survey from your Zendesk account:

1. Log on to your survey app within Zendesk.  
2. Click the **Remove Integration** icon on the top right corner of the home page.  

By merging Zendesk with Zoho Survey's email distribution, businesses can effortlessly gather feedback, improve customer support, and make informed decisions. This powerful integration enhances overall customer satisfaction and strengthens client-company relationships---all from a unified platform.

