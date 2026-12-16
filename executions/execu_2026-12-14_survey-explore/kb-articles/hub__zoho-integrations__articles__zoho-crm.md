# Zoho CRM

Overview   
Integrating surveys with Zoho CRM helps synchronize all your survey responses within your CRM modules automatically. You can add survey links in CRM email templates and view the responses from your leads and contacts within Zoho CRM. You can also add and update records in CRM modules as soon as the survey responses are submitted to Zoho Survey. Read more on integrating Zoho Survey with Zoho CRM.  
Why Zoho Survey should be integrated with Zoho CRM   
Zylker Support, a tech support company, leverages the integration of Zoho CRM and Zoho Survey to optimize customer sales operations. By automating the collection and analysis of customer feedback, they gain valuable insights into agent performance, process efficiency, and customer satisfaction. This data-driven approach enables the company to identify areas for improvement, recognize top-performing agents, and implement targeted follow-up actions. Ultimately, this integration empowers Zylker Support to deliver exceptional customer experiences and drive business growth.  
Pre-requisites:  
The below steps should be followed while setting up the CRM integration for the first time:   

1. Navigate to your Profile in the top-right corner, then select Manage Portal.  
2.   
3. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57dcd5ebfe42fc751808586d86b6b4fe38f5c2f42d223d5f4a25b3a12adadefbe809596ecce745a2f94a0cb82b2d751385?inline=true)
4. Choose Apps and Services \> Zoho CRM \> Connect.  
5. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577c70692d75a91fa0b3a0a4043d43b8ff46bb08beb52a50a040f678718ff07bc52319c831691fba7e08880f3a6f89addb?inline=true)
6. Click on Connect, then choose the environment accustomed to Zoho CRM.  
7. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57eee53b676ff84ecfe291ceb58ca64c8e89abd82d1dec32267f7964e72102d8c8afd6bf3cc15640abfdbfa1be13aec4f9?inline=true)
8. How to add a record in Zoho CRM   
9. The Add record action allows you to create new records in Zoho CRM when a response is submitted in the survey form. However, be aware this could lead to duplications.  
10. Follow the steps below to Add record in Zoho CRM:  
11. Navigate to the Hub\>Integrations from survey builder, and click on INTEGRATE for Zoho CRM.  
12. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5780562b98e70177810dc683e0933d11c50bae81e95a8233adbc7b9ad78696bb09a7f3e00ba16f64f5deded5088f8222d6?inline=true)
13. Choose whether your Survey requires the Production or Sandbox environment.  
14. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579be912f9a289851e89102c02b2b23c91845e6c09d03cf7fda0cc4a2f3e9bc2bc15889f3bc3cb1c913e442a7f608bd1ab?inline=true)
15. Choose the CRM module that has to be integrated with Zoho Survey from the dropdown and click Next.  
16. ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a4469e811dae19eea49c40c49553c7347618e96ebc9cba28b091ef73e98e271053be52905c5ef9232175c4689bbf193a?inline=true)
17. Select the sync type as Add record.  

After selecting the sync type, you can map the fields of your survey to Zoho CRM and start transferring data from survey responses to Zoho CRM.   
Once you have mapped the respective fields, click SAVE.  
How to Update a record in Zoho CRM   
The Update record action allows you to update existing responses in Zoho CRM when a response is submitted in the survey form. This can be helpful in scenarios when an attendee wishes to retake the survey or provide fresh responses without creating duplicate CRM records.  
Follow the steps below to Update record in Zoho CRM:  
Navigate to the Hub\>Integrations from survey builder, and click on INTEGRATE for Zoho CRM.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5760fa471292826f0f9aa989b3b7c9f5568263afe64ee93237df5241512b8e57596fa46deb7702d3594f8ebb80b946166f?inline=true)  
Choose whether your Survey requires the Production or Sandbox environment.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769257ee3995ad0acc02894e906bffaa6e845c39b06b9597db4ff96f64539c9bff544b046c309ae35fa78710f3adfe9be72c?inline=true)  
Choose the CRM module that has to be integrated with Zoho Survey from the dropdown and click Next.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692b933612125ef298d26fcd6c104aaf8302bf2459a2282bca95f24fd30359f5b02658db76e39ad5b2f91584250696518ad?inline=true)  
Select the action type as Update record.  
To prepopulate survey answers from CRM data, the following is to be done:  
1. [Configure variables](https://help.zoho.com/portal/en/kb/survey/settings/variables/create-variables-to-fetch-data-from-zoho-crm-fields/articles/create-variables-to-fetch-data-from-zoho-crm-using-crm-fields) for Zoho CRM.

2. [Prepopulate](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill) from Zoho CRM fields.

3. After selecting the action type as Update, you can map the fields of your survey to Zoho CRM and start transferring data from survey responses to Zoho CRM.

![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076929e52481c5bfdf0f1f8ce4f6b2dd1b4e8b9783f4fa2c18c5be990040b9e6985e52886915add4a383b6e9f6180a1683229?inline=true)

4. Once you have mapped the respective fields, click Save.

How to Add/Update a record in Zoho CRM   
The Add/Update record action allows you to add and update responses in Zoho CRM when a response is submitted in the survey form.   
When sending the survey through Zoho CRM, the record will be updated based on Zoho CRM's unique record ID.  
When sending the survey directly to the respondent, the record will be updated based on the system-defined duplicate check field followed by user-defined unique fields. If a record with an identical value exists in Zoho CRM, it will be updated with the new values. If not, a new record will be created in Zoho CRM. You can also arrange the unique fields in the order of preference.  
Follow the steps below to Add/Update record in Zoho CRM:  
Navigate to the Hub\>Integrations from survey builder, then click INTEGRATE for Zoho CRM.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57f5c9f8eed2650976dff3d0d0d402f969b91a3e6d474c80cff9a4a9517db002a0b8fd43e09d673f90033f0a1274158c12?inline=true)  
Choose whether your Survey requires the Production or Sandbox environment.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769253d99c3c89659351689b8c1b3724849736ec97ce6db746c7dd8805db4e6caa62927b53e6e76664f11f1e4c6b50665c62?inline=true)  
Choose the CRM module that has to be integrated with Zoho Survey from the dropdown and click Next.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076920a3a4df845cc29189d6b7f5176acf4d6a6c092890710b41c086ecbb393e34b62a8eb709ae23d31f4cf1b083ee6ba5ba3?inline=true)  
Select the action type as Add/Update record.  
There is an option to Arrange Zoho CRM fields in order of preference for upsertion. To do this, enable the check box for Prepopulate survey answers with information from Zoho CRM.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769206f9ca7e2866a2d5aeb7bbbe3e906ffb976bec1d5d47ded0c8262b197fb76a6cec7266c2392993f58ce7019c7261e2c2?inline=true)  
Note:  
The system defined unique field for Add/Update sync type are as follows:  
Leads Module - Email_Address   
Accounts - Account_Name  
Contacts - Email,   
Deals- Deal_Name  
Campaigns - Campaign_Name  
Cases - Subject  
Solutions - Solution_Title  
Products - Product_Name  
Vendors - Vendor_Name  
PriceBooks - Price_Book_Name   
Quotes - Subject  
SalesOrders - Subject  
PurchaseOrders - Subject  
Invoices - Subject, CustomModules - Name  
How to map direct values to Zoho CRM   
You can add direct values to your CRM field using the Direct value field under Zoho Survey. Type in the corresponding value. If you don't have a suitable CRM field already, create a custom field in Zoho CRM and then map the field to the question.  
Follow the steps below to map direct values to Zoho CRM  
Navigate to the Hub\>Integrations\>CRM   
Choose the action type as Add or Update or Add/Update  
After selecting the action type, while mapping the fields of your survey to Zoho CRM, choose Direct value.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692ea344b215d42c35e61e8d1b6707298b051df2cfed3eb5428e44660d737ed92d0e1d1f3b1eddd9d5192bd2daca2ee7b8d?inline=true)  
The direct values for various CRM fields are as follows:  
Checkboxes - true/false/True/False  
Date field - Date in YYYY-MM-DD format  
Number - Map with a numeric field in the survey  
URL - Map with a valid URL format  
Individual response URL - Map with the CRM URL field  
Response start/end time - Map with the CRM Date/Time field  
For example, if you want to enable or disable a CRM checkbox field from the survey, you can add a direct value and type True.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769261d4232ca226c55bb85a5de722ee96c20cac28a0041a7560b21d7679223c951a276e4abb018db00a0a39256a530ff354?inline=true)  
In CRM, you will find it enabled like this:  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076926281ecc73a4671d37a4d8ca4e9622bf7a5f710c525cff7d84a0a33dfdc466944f0bc968f38f67bbd8ebb0833877ddc4e?inline=true)  
However, if you want to disable that particular checkbox field, you can type in 'False'.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692d36cbb87301a0b2a827ea2cb0c7c3d6dca018c5be60f71f22a8bec393936e2e7e82e34bb7d23d21162f02bb591ca4723?inline=true)  
Similarly, for other fields, see how you can map them in your survey:  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692dbd3d820018574326045c995eb22c256d62b92c2e67c94d840962ddc5dc90917fa06ad02e81ff8e69b57676cb13654df?inline=true)  
This is how you will find them in your CRM account:  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692c649cb3e7fc6ff07a9f34d4d155b39fb0d5c795b3cdac67958ce48100195f2f657583afedf09baaefc740d3f5018e44f?inline=true)  
How to attach Survey responses as PDF file:  
Zoho Survey gives you the capability to attach individual responses as PDF in CRM. To enable it, follow the steps below:  
Scroll down and navigate to the ATTACHMENTS in the CRM Integrations page.  
Enable the Checkbox under Responses meant for including individual responses as PDF in Zoho CRM   
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692df54dcbcebffa98e5bc36f684cb3754bf1c2eae9e365685d61aba2470be749aba0bd30d52e49dc4c7105df193502eefc?inline=true)   
How to attach File Upload responses in CRM  
If you have a Signature or File Upload question in your survey, Zoho Survey gives you the capability to attach those file responses to CRM. To enable it, follow the steps below:  
Scroll down and navigate to the ATTACHMENTS in the CRM Integrations page.  
Enable the Checkbox under Questions meant for including uploading file responses to Zoho CRM.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769220e0f207f4d267f34475f44c9454309017abb2d3d0160ff3a4d1eab257aac9cc3736cb51c2db4f97968399f0cf8891ef?inline=true)  
How to take actions on CRM response :  
Navigate to CRM SYNC STATUS inside the CRM integration.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076927c715eac7c14e66f37a59c81f564f06d4b327ead961081684b7b276cc6a2b50926b5637b5e0a69a86bf09efcb3ebe361?inline=true)  
Click the SYNC STATUS. The response data will be loaded. Note that the data for each status, such as Successful, Untried, and Failed, will be loaded separately.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692d34e115f656f5afdd41807f89b557a1df12314c56ea2fcf132c74fd72b0ab22120db9c4798de21b281bb833bb413d6ca?inline=true)  
The responses with Zoho CRM will be shown as below.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076926626a4ac9effeff4a3eed78a078e1e7c36e3b562b859e6e22f5825265a0573283605440880bb4c2168f156b81179fc1c?inline=true)  
To edit a response   
To edit a response, hover over the response and click the ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57956f6a87d38306acf7ab1dcbbe022cbca31b9ae53abb630c92a621e84c48357c23e2a3f64a3e15b0ad5e35a1056a3011?inline=true) icon.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769290863f8db2a9e0d4da9bdd04afb9da07ef31009df477ef50238c7adada541fd758c7cb2b32d56bdce952728bbc528fbd?inline=true)   
To view a response   
To view a response, click the View icon  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076928fba0784bc2462dbe3e924f0137feebc8a12d99b891b4e8704c9d828b97d9b64d79e552c8f13c81b004aa575e0b0eacf?inline=true)  
To Sync Response   
To sync a response, click the Sync icon  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076923e4a0482c847e61a7366ddb0861226e70506ebdf7893cf4fc879a72a614b0aac4742f09818dccf8f208e97134c3a96eb?inline=true)  
To delete a response   
To sync a response, click the ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57fccd1261dceb590789f67fd0c5ec84699f0ac29e6463b572c56fcf4bbce4d61f90c60ee146a40b766f47781b3cb1798a?inline=true) icon  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076927abf4d77b7c729f1c23633afb18303af9bcc383316183d05260bfe4120ba0891d54a8ce204a49388cad44386f96b0f3c?inline=true)  
How to check the status of Zoho CRM integration   
Click CRM Sync Status in the top-right corner of the section.   
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692da3f622bf7c5f9915f0a77a6ca5d3db4c441f4504d1bed3ff2d4c6563424dd1c5da1d698b73bdeef7154944dcad8291c?inline=true)  
Successful: Responses that have been successfully integrated into CRM.   
Untried: Responses that haven't been pushed to CRM.   
Failed: Responses that failed to sync with CRM.   
Sync All: Sync all responses at once.   

|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Note                                                                                                                                                                                                    |
| The sync status shows when the response was submitted and the IP address from which it was submitted. Corresponding records will be created in the Zoho CRM module you selected during the integration. |

<br />

How to remove Zoho CRM integration from a Survey   
Navigate to the Hub section and choose the Integrations section.   
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076920665ff6e53347ad8af96b73544d9dbf68d008064f207d0a77ead6077a809bac857cec2ed7615de70c7537dbd0b1732c5?inline=true)  
Click Remove Integration under the Zoho CRM label.   
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692298fecf40de4dc3c7825c7a28e5a6f6132227aee36ea6e3081eeb73e94dcf87cad4e3a6c44774d2f1612cfca68ae71f5?inline=true)  
Click Remove.   
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769299edbcc1351de6f1b5681e2053972960f3f2c099d7070ecf8fda5e990a5c23f3ef6cc38765e43c4f07ef7d1057e11443?inline=true)  
Access   
All Pro and Enterprise users can use the Zoho Survey and Zoho CRM integration.  
Points To Note   
If a survey is integrated with Zoho CRM before publishing, all of the responses will be synced automatically. If it's integrated after publishing, only the responses received after the integration will be synced. Update previous responses manually.  
You'll find the custom domain link in Send Email and Templates within Zoho CRM if you've configured a custom domain in the survey. For existing templates, you can always edit and save the custom domain link.  
FAQ   
See Also   
How to view Zoho survey responses and reports in Zoho CRM  
How to send a survey within Zoho CRM  
How to attend a survey from Zoho CRM  
How to automate the process of updating Zoho CRM data with Survey responses

