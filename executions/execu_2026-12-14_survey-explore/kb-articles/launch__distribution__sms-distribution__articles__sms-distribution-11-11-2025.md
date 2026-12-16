# SMS Distribution

Follow the steps below to start sending surveys using SMS Distibution:

## **For Zoho SMS service:**

1. Navigate to the Launch tab, and under Distribution in the left pane, click on the SMS icon. Then click on the Create SMS icon.  
   ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87be5081856f41ffa5f5ea625896a71f45b17833de7169aa4016870c97f197ddfc4787d0e4939f632eb6041f05a8f45a3de4?inline=true)  
2. In the Connection dropdown, choose the SMS connection you have configured  
   1. Select the Zoho SMS Connection.  
      ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87bedf86f71a8cac895cd690c6947308432a42a35e7d7b80425f55956db6e5b3bb664b703b62b70a226cc521fa9a1c436e62?inline=true)  
   2. Upload the **DLT** file.  
      ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87bea7d52f052569e3fc1672ce5822a20783b40a6c519467b6ef8d93cb817281d69f9b15845562fff53b2caf68ace16b7d85?inline=true)  
   3. Click on the template you want to use.  
      ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87bec38c145addde90544eb2663a79856030354c8dae7b1a37cae6a6083d6dc53c7e1437e7878b1a0e02716cb95505b2548a?inline=true)  
   4. Choose the variables you wish to replace the keys in the template .Ensure **{Surveylink}** variable is added as its mandatory.   
      ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87be14911097826ca46572eddb34f68e6e0e6098db3c90006149d107d83eb96e5bf64628d3ea8979182847aaa0b47213fc65?inline=true)  
   5. Once the variables are added click **Save** .  
   6. Verify the template message, and then click **Next** .  
      ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87bee7c6155f33214c75a55eb3911ca95da54c38e46a1567a7acdbda716fdb6ef346fa6d9f17b4f2722b7b411ab08eb16623?inline=true)
   7. Then you'll have to import contacts to distribute the survey which are explained in this [section](https://help.zoho.com/portal/en/kb/survey/launch/distribution/sms-distribution/articles/sms-distribution-11-11-2025#To_import_contacts_for_survey_distribution).

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note** :  

1. The uploaded templates have an **approval period** , only after which they can be sent as SMS Invites. During the approval period, they can also be rejected.  
2. For SMS Service, the template cannot be edited. It can only be replaced or copied from an existing template by clicking the **Copy an existing template icon.**
3. On saving a template, **0.002 credit** shall be deducted from your available credits.  

## For third-party apps (SMS Magic/ Twilio/ Clickatell)

1. Navigate to the Launch tab, and under Distribution in the left pane, click on the SMS icon. Then click on the Create SMS icon.  
   ![](https://desk.zoho.in/galleryDocuments/edbsn2c35c7427a547a5f60694c39a55b87be5081856f41ffa5f5ea625896a71f45b17833de7169aa4016870c97f197ddfc4787d0e4939f632eb6041f05a8f45a3de4?inline=true)  
2. In the Connection dropdown, choose the SMS connection you have configured:  
   1. Choose the **Connection** type (Twilio/SMS Magic/Clickatell)  
   2. In the Editor, add the custom message to be shared along with the survey, using the rich text editor, and then click **Next** .  
      ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b4afe1ed1ac11efe4c723259f9f86a770ea22eb165999b7369d9a632eea8b016f614187005aca16bdc2d226bd45a8b2c8?inline=true)
3. Then you'll have to import contacts to distribute the survey which are explained in this [section](https://help.zoho.com/portal/en/kb/survey/launch/distribution/sms-distribution/articles/sms-distribution-11-11-2025#To_import_contacts_for_survey_distribution).

## To import contacts for survey distribution

1. To select the contacts for survey distribution, hover over the **Import icon** and click on it to start importing contacts.  
   ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b9a4af32f605327847e4eb3ff4d2ae68ebd64a377d7ac6227825da09c4ff708c78a967d5954941ce08a5688b164c2cd5b?inline=true)  
   The contacts can be uploaded via CSV or XLS files or manually entered:  

   1.

      ### **To import contacts from a CSV file :
      ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18bfead35bd79d34ac83b706332a435145020227a9ae7293408028d4aef646e77ffe695bf3b969cfc16fa724944d6324b45?inline=true)**

      1. Click on the CSV icon and select Choose file icon to upload a CSV file.  
      2. Enter the new group's name in the Name your new group text box and click on the Add icon.  
   2.

      ### **To import contacts from an XLS file:
      ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18ba453cd96b905e60c18a2355afee7505dc727732a54e1a7cde34b58a1ea121de19367767dfba7c9c090ae2cb8c2126be6?inline=true)**

      1. Click on the XLS icon and select Choose File to upload an XLS/XLSX/ODS file.  

      2. Enter the new group's name in the Name your new group text box and click on the Add icon.

   3.

      ### **To manually enter the details:
      ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b3b97985cd57121ee767c436d0f76ed67b66c5c26b53f773beb6a4aa984a8fbf168dd99946d117c789e704932ef5fd283?inline=true)**

      1. Click Manual and type or copy-paste contacts.  

      2. Enter the new group's name in the Name your new group text box and click on the Add icon.  

   4. You can also set Triggers to send invites to the people based on events created via third-party apps. For that add a Trigger name.  

   5. Then click Next and set-up your Invites as One-Time or Recurring Invites.  

## To Schedule SMS Distribution

Follow the steps below to schedule your SMS Invites  
SMS Distributions can be sent out as can be scheduled Invitations by configuring them as :  

1. One Time Invites  
2. Recurring Invites  

![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b23126621c278156747516b9eb1c733612000175ab4569d3ddfccad906de24b92fc9d664d0cd527401ad41e0bc6aa2e91?inline=true)  
You'll be prompted to choose from the following options:  

### One Time Invites

Under One-time invite, you can choose to send an SMS immediately or schedule it. The invitation will only be sent once. This can be used in scenarios like sending a customer feedback survey or a growth analysis survey.   
![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b56ee239ef4a0ba56eb86423c0d62eff1684db2aab4e5dd9bea90fde0f04f6e2b47005c39eb6f9f0d52ba64d66d2f2114?inline=true)

1. To send the invite at once, select**Immediately** .  
2. To schedule a particular date and time, select At a specified date and time.  
3. Choose the date from the calendar and set the time to schedule the SMS to be sent.  

### Recurring Invites

You can configure sending SMS as Recurring Invites to ensure the invitations will be sent periodically.  
Follow the steps below to configure Recurring Invites:   
![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b66c3f874eb796c26074238ca0378fbee8cb7daf43e397892c17dcf1596662a3f9e7b69005534fad66576951f484d96f5?inline=true)  

1. Set the Frequency of sending Invites as either Daily, Weekly, or Monthly.  
   1. To send the SMS every day, select Daily.  
   2. To send the SMS every week, select Weekly, and select the days to send the SMS messages and the Time Slot(s).  
   3. To send the SMS every month, select Monthy, and set the cycle.  
   4. If it's Daily to send the SMS on specific dates.  
      ![](https://desk.zoho.in/galleryDocuments/edbsn4b535024fd65115e849f257b97c8f18b5a82b382f17a236ae58646dd1b4942f42d12695c3e2f4808a8b286149eef800287d343331b0619fa5b8ae8650bfb2632?inline=true)  
2. Choose the **Start Date** for the SMS Invites to begin sending.  
3. Select the **Time Slot(s)** : Choose the time slots at which the invites should be sent . For example if you want a Feedback survey to be sent at 10:00 AM, 15:00 PM and 19:00 PM then add those 3 time slots  
4. Set the **Schedule Intervals** : Schedule the intervals at which the recurring invites should be sent. If the frequency is daily, weekly, or monthly, the invites will be sent as such by default. However, you may customize the interval frequency by choosing any of the options in the dropdown.  
5. Set the **Trigger Expiry** to choose an end type for the SMS schedule. It can be set to be non-stop, based on a date, the schedule count, the collector response count, or the survey response count.  
6. Once you're done, click Schedule and proceed to [Schedule a Reminder](https://help.zoho.com/portal/en/kb/survey/launch/distribution/sms-distribution/articles/sms-distribution-8-8-2023#To_schedule_a_reminder_for_an_SMS_you_have_sent).  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)Note :Click on the Skip Weekends checkbox to skip sending the SMS on weekends.

