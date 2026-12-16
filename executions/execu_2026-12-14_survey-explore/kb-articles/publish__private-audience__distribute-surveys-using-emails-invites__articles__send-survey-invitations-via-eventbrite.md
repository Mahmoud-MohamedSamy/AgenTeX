# Send Survey Invitations via Eventbrite

## Overview

Integrating Eventbrite with Zoho Survey is a seamless and powerful solution for event organizers. By combining Eventbrite's event management capabilities with Zoho Survey's efficient email distribution system, organizers can effortlessly collect feedback and opinions from attendees. This integration streamlines the post-event survey process, enabling organizers to gain valuable insights, measure event success, and make data-driven decisions for future events. With user-friendly interfaces and robust features, this integration simplifies the feedback collection process, ultimately enhancing event experiences.  

### Use case:

Suppose you're an event coordinator at an organization that offers workshops on various topics. You want to send out a survey to the workshop registrants to gather feedback about the event once it is over. To do this, you create an event on Eventbrite with details like the event name, date, time, location, and registration fees. Next, you set up an integration between Zoho Survey and your Eventbrite event to send an email when a workshop registration is completed. Once the workshop is over, you can send a personalized email with the survey link to each attendee's registered email address. This email can be written in such a way as to thank attendees for participating in the workshop, with a link to the Zoho Survey form.  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)

|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Note**                                                                                                                                                                                                                                              |
| Due to some technical issues, the Zoho Survey app will not be displayed in the Eventbrite marketplace for new users. However, existing users who have already installed the app in your Eventbrite account can continue using it without any trouble. |

### How to create a collector to send survey invitations via Eventbrite

1. Select the required survey and click the **Builder** option from the left pane.  
2. Go to the **Publish** tab in the top-right corner.  
3. Select the required collector or click **Add New Collector** .   

![](https://desk.zoho.in/galleryDocuments/edbsnb983fc875993f8c4db00b55109aab3fbed0c4dd12233af9baf483748c0749eaad0bd96a99805deaf5cd5f04310bbebd71240b719af733d6a420e4018316a8b6b?inline=true)

1. For a new collector, under Email Invites by Zoho Survey, click **Create** , then select **Create Email** under Eventbrite section to send surveys to your contacts on **Eventbrite** .   

![](https://desk.zoho.in/galleryDocuments/edbsnb983fc875993f8c4db00b55109aab3fb93a8471e89d51ce7d2c833948e68a078d477b6c5c63221f21b4753a5039675615a6b5fa85c2d9c7ffeb13c6d74b263ff?inline=true)

1. For an existing collector, click **Create Email** under the Eventbrite section to send surveys to your contacts on Eventbrite.  

![](https://desk.zoho.in/galleryDocuments/edbsnb983fc875993f8c4db00b55109aab3fb715eb47e2c61db61279fa526a274281ab0d1f83adcbea8454d2b3c7c8dddcd92c16a02165756bb79de19e231f4593120?inline=true)  

### How to install the Zoho Survey app in your Eventbrite account

1. Log on to your Eventbrite account.  
2. Click **Manage Events** in the top-right corner to select an event.  
3. Click **Manage** in the event you want to select.  
4. Click**Extensions** on the left pane.  
5. Click **Zoho Survey** from the list of published apps.  
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvc96131bbd0f74f1fbb907fb0a68b4c0b)  
   You can also search and find [Zoho Survey](https://www.eventbrite.com/apps/zoho-survey/) in the [Eventbrite Spectrum tool](https://www.eventbrite.com/apps/) or under the following sub-categories:  
   1. **Categories** - Marketing Tools  
   2. **Event Types** - Conferences  
   3. **Services** - Syncs Attendees  
6. Click **Install App** .  
7. Click **Allow** to let Zoho Survey access your Eventbrite account.  

### How to send a survey to your event attendees

1. Log on to your survey app using your Zoho Corp account. If you don't have a Zoho Corp account already, sign up to use the app.   
2. Click **Create New**after opening the Zoho Survey app.   

3. Select a survey to send from the *Select a Survey*dropdown list.  

4. Select a collector from the *Collector*dropdown list.   

5. Click **Next**.   

6. On the *Compose Email* screen, click the **Templates** dropdown.   

   1. To select an existing email template, click **Select an existing email template** . Select a template and click **Use Template**.  

   2. To save the current template for future use, click **Save as Template**. From here, you can choose to overwrite an existing email template or create a brand new template.  

7. Enter the subject of your email in the *Subject* textbox. You can personalize the email by inserting variables with the **Insert Variable** option.  

8. To edit the email contents, click on **Edit Message**.  

   1. From here, you can edit the *Header, Body* , and *Survey Link* sections. Enter a title in the *Title Name* textbox.  

   2. Click the **Background Color** and **Font Color** palettes in the *Header* section to adjust the colors of the template.  

   3. Enter the body of the email in the *Rich Text Editor* .  

   4. Set the survey link display type to **Button** formator **Question** **Embed** format.  

      1. If you choose Button:   

         1. Enter the button label in the *Button Label* textbox.  

         2. Click the **Background Color** and **Font Color** palettes in the *Button* section to adjust the colors of the button name.  

      2. If you choose Question Embed:  

         1. Choose the question to be embedded from the dropbox.  

   5. Add a URL parameter by clicking **+ Add Parameter** . Enter the URL and select the required value. Click **+** to add more parameters and **X** to delete a parameter.   

   6. Click the **Select Value** dropdown and choose a value. Similarly, you can insert a direct value as a respondent variable. For example, type "Organization" and under *Select* *Value* , click **Param-Value** ,and enter "XYZ Inc." Make sure you have created a corresponding custom variable for "Organization" in the survey.  

   7. Select **Show "Powered by Zoho Survey"** in the footer preferences, if you want to display this message.   

   8. Click **OK.**   

9. Click **Next** .

10. ![Edit email template](https://www.zohowebstatic.com/sites/default/files/survey/email-distribution-new-survey1x.png)   
11. Enter the sender's name in the *Sender Name* textbox.  

12. Choose the "from" email address from the *From dropdown.*  

13. Choose the replying email address from the*Reply to* dropdown and click **Next**.  

14. Select your recipients from the *Select your Recipient*dropdown list. The recipient list is categorized byusers' attending status and ticket type. If you haven't yet added any attendee email addresses, please add them and refresh the page to proceed.   

15. Click **Next**.   

16. To send the email immediately, click **SEND NOW** under *Immediately*.  

17. To schedule the email, click **SCHEDULE** under *At Scheduled Time*. You can choose the date and time from their respective dropdowns to schedule the email.  

18. Select **Send Periodically** to send the email regularly over a defined period and set the interval. Select the start and end dates from the *Start Date* and *End Date*calendars respectively.  

19. Click the **Set Interval** dropdown to select the interval and time at which the email should be sent out.  

20. If you want to set a custom interval, click **Custom Interval**and select the interval and date from the dropdown.  

21. Click **Schedule**.

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)

|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Note**                                                                                                                                                                                                                                                                                                                                |
| * You can add up to 1,000 email addresses per batch in an email campaign (i.e. you can send 1,000 emails at a time). * Only verified domains in DKIM can be displayed as "from" addresses. If the domain is not configured, the default "from" address will be "[survey@invitation.zohosurve](mailto:survey@invitation.zohosurve)y.com" |

### How to track your survey

1. Click the survey you want to track for an event from the list of published surveys. If you have multiple collectors for the survey you selected, you can track the survey using each of those collectors.   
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

### How to edit the draft email invite

1. Click on the Draft Saved tag on the email template and click ![](https://www.zohowebstatic.com/sites/default/files/edit-icon2x.png) to edit the default email template.   
2. Edit the contents of the email invite as described above and click OK.   
   ![Edit email template](https://www.zohowebstatic.com/sites/default/files/survey/email-distribution-new-survey2x.png)  
3. Make edits to the title of the email template, if any, in the *Title name* box. If you do not make any changes to the title, it will take the name of the survey by default.   
4. Click **Background color** and **Font color** palettes in the *Header* section to adjust them in the template.   
5. In the *Button name* field, make edits to the button name, if required.   
6. In the *Button URL* field, click **+ Add Parameter,** to insert the respondent variable from Eventbrite into your survey.   
7. Type name, if, for example, you want to track the respondent's name.   
8. Click the *Select value* dropdown and select either first name or last name.   
9. Click **OK** . Similarly, you can also insert a direct value as a respondent variable. For example, type 'Organization' and in Select value, click param-value and enter "XYZ Inc". Make sure you have the corresponding custom variable for 'organization' created in the survey.   
10. Click **Background color** , and **Font color** palettes in the *Button* section to adjust them in the button name.   
11. Select whether you want to show the default 'powered by Zoho Survey' option.   
12. Click **Save** .   
13. Click **Send**to distribute your survey through email. You can also save a draft version and send it later.

|----------------------------------------------------------------------------------------------------------------|
| **Note**                                                                                                       |
| You can add up to 1000 email addresses per batch in an email campaign i.e. you can send 1000 emails at a time. |

<br />

### How to schedule an email invite or a reminder

You can now automate an email distribution invite or a reminder to be sent out at a time you decide. [Learn more about it here](https://help.zoho.com/portal/en/kb/survey/launch/distribution/articles/email-distribution#Schedule_Email_Distribution).  

### To search for a particular Eventbrite contact to check if they have answered your survey:

Click **Recipients** and select **Search Recipients****.**   
**![email distribution recipients](https://www.zohowebstatic.com/sites/default/files/survey/recipients-new-survey2x.png)**   

### How to filter your recipients

You can now filter your recipients based on the following parameters:   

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

### How to remove Zoho Survey from your Eventbrite account

1. Click your profile picture in your Eventbrite account.  
2. Click **Account Settings** .  
3. Click **Apps** in the *Organizer* section on the left pane.  
4. Click the delete icon for the Zoho Survey app.  

The integration between Eventbrite and Zoho Survey empowers event organizers with seamless data collection and analysis capabilities. This integrated solution optimizes event experiences, amplifies attendee engagement, and paves the way for future success with ease and efficiency.

