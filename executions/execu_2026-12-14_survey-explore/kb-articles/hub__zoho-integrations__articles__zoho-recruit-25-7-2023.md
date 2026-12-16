# Zoho Recruit

Integrating surveys with Zoho Recruit enables the automated addition or updation of candidate records in Zoho Recruit from Zoho Survey's responses. When Zoho Recruit fields are mapped with their respective survey questions, the survey answers given by users are added to the respective Zoho Recruit fields automatically.

### Use Cases:

As an HR, you are supposed to collect the bio-data of all the candidates who attend your organization's interview. You prepare a survey that has questions regarding the candidates' contact information and educational background. Next, you map the survey questions with the respective Zoho Recruit field. Finally, you send the survey to all the candidates in your mailing list and once they submit survey responses, all the information will be added or updated in the corresponding Recruit contact.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571e98985a750d3ac97c3e4d84071d3000079ca2e0291556b5a4f03ce00cf38572c07eeecd4d809ebf6e613c43e3ec4fbb?inline=true)  

### To Integrate Zoho Recruit with Zoho Survey:

1. Select the *Hub* tab.   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579bb400838587a8c1c7717199ac2bbaa73549b646c7cca9a9891fc96ec1789f82e19717991341e81f03b8803765355326?inline=true)  
2. Select the *Integrations* section.
3. Click **Integrate** in the Zoho Recruit section.
4. Select a Recruit module.
5. Click **Next**.
6. Select an appropriate action type. There are three ways to sync responses with Zoho Recruit: add record, update record, and add/update record. After selecting an action type, you can map the fields of your survey to Zoho Recruit and start transferring data from survey responses to Zoho Recruit.  
   1. **Add record** : Add a new record for each response even if there are duplicate records.   
      ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57cb3c409fe1032668083b2898023e66ff40eaac013d0f6ba32f5c17f023ab929a49b365681df9697559ac4a9677754bc0?inline=true)  
   2. **Update record** : Update an existing record in Recruit. If you are sending your survey through Zoho Recruit, you can opt to enable Prepopulate survey answers with the information from Zoho Recruit using [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables). When a respondent opens the survey, the details from Zoho Recruit will be shown and will have an Edit option. For example, if the user's name and email address are already available in Zoho Recruit, they will be displayed in the survey.  

To prepopulate information from Zoho Recruit using variables:  

1. [Configure variables](https://help.zoho.com/portal/en/kb/survey/settings/variables/create-variables-to-fetch-data-from-zoho-recruit/articles/create-variables-to-fetch-data-from-zoho-recruit-using-recruit-fields) for Zoho Recruit.  
2. [Prepopulate](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill) from Zoho Recruit fields.  
3. After selecting the action type as Update, you can map the fields of your survey to Zoho Recruit and start transferring data from survey responses to Zoho Recruit. Click Save.  

![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692c7a44e7dd7547799e21504089a9d2e06ccdf5aa47b166c6d4061cc3c939ed96d621a0f48d11a75cbd4e27f811f5382a6?inline=true)  

1. **Add/Update record** : Sync responses in two ways under this action type:  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5711ce9a73c8c56b783501cc51d80b0478a63fb7c563c43d8e0941d6b8fbfd66288e92f88aa1931ac0704699bc2bf23fc6?inline=true)  
   1. When sending the survey through Zoho Recruit, the record will be updated based on Zoho Recruit's unique record ID.  
   2. When sending the survey directly to the respondent, the record will be updated based on the system-defined duplicate check field followed by user-defined unique fields. If a record with an identical value exists in Zoho Recruit, it will be updated with the new values. If not, a new record will be created in Zoho Recruit. You can also arrange the unique fields in the order of preference for upsertion.   

7. Map Zoho Recruit fields to the corresponding Zoho Survey questions that you want to update.   
8. Under Zoho Survey, click the dropdown and select the questions that will map to a Recruit field.   
9. Select the corresponding field name under Zoho Recruit.  
10. To add direct values to your Recruit field, select the required Direct value like Checkboxes, Date field, Number, URL,   
11. Individual response URL, and Response start/end time under Zoho Survey. Type in the corresponding value. If you don't have a suitable Recruit field already, you create a custom field in Zoho Recruit and then map the field to the question.  
12. Click + to add a new row.  
13. Click x to remove a row. If you have a Signature or File Upload question in your survey, enable the option by clicking the corresponding checkbox under questions in the Attachment. Enable the other required questions and documents from their checkboxes as well.  
14. Click **Map** to map question options to Recruit field values and click **Map** .  
15. To attach individual responses as PDFs in your Recruit records, select the corresponding checkbox.  
16. Click **Save** .  

### To check the status of your integration:

1. Select the *Hub* tab.
2. Select the *Integrations* section.
3. Click Integrate in the Zoho Recruit section.
4. Select a Recruit module.
5. Click **Recruit Sync Status** in the upper-right corner of the section.   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576873d7950d06290dcef9870d528cb7b92291958b00210a35c0b6c0ab3f6b37610c536e9c8b2e6879df81666606637300?inline=true)  
   1. **Successful**: Responses that have been successfully integrated into Recruit.
   2. **Untried**: Responses that haven't been pushed to Recruit.
   3. **Failed**: Responses that failed to sync with Recruit.
   4. **Sync All**: Sync all responses at once.
   5. **Edit a response** : Hover over the response and click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b570649acb1fb9235e9bdd345c5c61f5cd8bf4d61d6ec79482684fd31e46096610be9231bea96e9560dffd6c799168089bd?inline=true).
   6. **View a response** : Hover over the response and click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57d283631fa49894b0f7625c0422615cbc03475e94c5cca0bbafaae54d434f01cff1791abc76a1329d9c9b47ca52c47d94?inline=true).
   7. **Sync responses individually** : Hover over each response and click **Sync**.
   8. **Delete a response** : Hover over the response and click **Delete** .  

### To remove an integration:

1. Click the *Hub* tab.
2. Click the *Integrations* section.
3. Click **Remove Integration** in the Zoho Recruit section.
4. Click **Remove** .   

### Behaviour:

1. The Zoho Recruit integration will be displayed under the 'Apps and Services' section of the survey setup page. Once the user connects to the Recruit integration, the Recruit portal ID and name of the portal will be listed.
2. If a user wants to connect to another recruit portal, should remove the existing portal and reconnect with the portal that he/she wants to integrate.
3. If a survey is integrated with Zoho Recruit before publishing, all of the responses will be synced automatically. If it's integrated after publishing, only the responses received after the integration will be synced automatically. In case of partial responses and the responses collected previously, you'll have to sync the previous responses manually.
4. You'll find the custom domain link in Send Email and Templates within Zoho Recruit if you've configured a custom domain in the survey. For existing templates, you can always edit and save the custom domain link.  
5. The direct values for various Recruit fields are as follows:  
   1. ﻿﻿Checkboxes - true/false/True/False
   2. Date field - Date in YYYY-MM-DD format
   3. Number - Map with a numeric field in the survey
   4. URL - Map with a valid URL format
   5. Individual response URL - Map with the Recruit URL field
   6. Response start/end time - Map with the Recruit Date/Time field  
6. For example, if you want to enable or disable a Recruit checkbox field from the survey, you can add a direct value and type True.  
7. To send surveys from your Zoho Recruit module, to learn how to integrate Zoho Survey with Zoho Recruit, [click here](https://help.zoho.com/portal/en/kb/recruit/integrations/zoho-apps/zoho-survey/articles/zoho-survey-setup).  
8. To view survey responses and reports in Zoho Recruit, [click here](https://help.zoho.com/portal/en/kb/recruit/integrations/zoho-apps/zoho-survey/articles/survey-usage#View_Survey_Responses).

### Access:

The Zoho Survey integration with Zoho Recruit is available for Pro and Enterprise plans.

