# Create Variables to Fetch Data from Zoho CRM using CRM fields

## Overview

Create variables as text, email, number, date or choice to fetch data from Zoho CRM into your survey. Use these variables to prefill survey fields, apply logic, filter reports and send data back to Zoho CRM using the record ID.  

### Pre-requisites:

1. Integrate Zoho Survey with Zoho CRM.  

<https://help.zoho.com/portal/en/kb/survey/hub/zoho-integrations/articles/zoho-crm#Why_Zoho_Survey_should_be_integrated_with_Zoho_CRM>  

### How to create variables to fetch data from Zoho CRM using CRM fields:

1. Select the survey and go to Builder \> Settings \> Variables.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7972d5898141f4d5082a43ef8ae1dedb371aa0180c84c36d33584cfafdf01a88159b6574fd717cec4acdb165b310fd819be?inline=true)

1. Click **Create Variable** .  
2. Select source as **Zoho CRM** . Click **Next** .  

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cfb13d70d02582536fade759c6da9c1d9815f29424e45d467a7b9d4a7a0e9d5eb2235051873ad542dfcc828b01adde1b66?inline=true)  

1. Select the CRM Environment and CRM Module to create the variables.  

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cfd13dc9b54f43206583c195ed63a6bad3572e67c526cd700060dabde2329c529fce501918cc3a553faad45a8f31ca8b0e?inline=true)  

1. Select all the required CRM fields to create variables and click **Next** . Use **All fields** to select all CRM fields.  

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cf714d2308912bb2d608f1b6a88975a32875b0e6c6f62e0c6af47264bcebe33ab04b67fedb8bdd771fd109a9c2622ed13a?inline=true)  

1. The Labels are prepopulated from Zoho CRM and can be modified as required. You can rename the options for choice fields.  
2. Modify privacy settings or remove variables as required.  
3. To add CRM fields, click **Add variable** .   

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cf213e1364e7ccf6faddfa10a74e86e30552d5381a262512860c3872a7523f3404dfb3ab91a2d16250f5ff550887aef1f3?inline=true)

1. Click **Save** .  

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
**Note**:  
To capture the selected fields, create a Zoho CRM collector and send your survey through Zoho CRM.  

### How to add a new variable to the Zoho CRM parameter fields:

1. Select the survey and go to **Builder \> Settings \> Variables.**   
2. Click the **Edit** icon next to Zoho CRM.  

<br />

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cf42f21d3bb539d88abb62bdd91ed32e9c6745ff2f0236d7539eac8bb076760e89b680add7416a97fe2c6f115f12aa006a?inline=true)  

1. Click **Add Variable** .  

![](https://desk.zoho.in/galleryDocuments/edbsneec8fbe1122752fd2f641f949f0181cf84bf03fce5f360653629bbaabc8e7064cada21ba356108d4fcdf154d37c32211febc620ff0ef8effe7ede7fb7deb9d1f?inline=true)

1. Enter the details for the following fields:  
   1. **Variable Name** : Enter the name of the variable. Variable names can't contain spaces. Use only letters (A--Z, a--z), numbers (0--9), periods (.), underscores (_), and hyphens (-).  
   2. **Label** : Enter a description for the variable. This variable label will be used throughout the survey to reference the variable.  
   3. **Type** : Select the data format of the variables.  
2. Click **Save** .  

### How to edit variable configuration for Zoho CRM:

Add, delete or modify the variables to update the configuration when the data you fetch changes. Rename the variable names, modify the labels as per latest requirements, mark variables as ePHI, or encrypt answers to mask information sent via Zoho CRM.  

1. Select the survey and go to **Builder \> Settings \> Variables.**
2. To edit the choice labels for an existing configuration, click the **Edit** icon next to the existing Zoho CRM configuration.  

![](https://desk.zoho.in/galleryDocuments/edbsnd9d803fa9920bd24b00905d53a8f936d48f4c251a66fc8768b2afbd998e851266f4a158713568d5f1d28b11d8a41789c8c26bb42f93eb5b4ddd2ca27cfbf9363?inline=true)

1. Modify the variable names or labels as required. You can also [**encrypt** variables](https://help.zoho.com/portal/en/kb/survey/settings/variables/encrypt-parameter-values/articles/encrypt-parameter-values) or **[mark as Health Information](https://help.zoho.com/portal/en/kb/survey/settings/variables/mark-variables-as-health-information-ephi/articles/mark-variables-as-health-information-ephi#Overview)** .   

![](https://desk.zoho.in/galleryDocuments/edbsnd9d803fa9920bd24b00905d53a8f936d18772c58e24ad081ced41a548ebc5280ff452d62fb311772fbe0620569d4348616ee9555c1cd13f2f4aec1db43ca3224?inline=true)

1. Click **Save** .   

### How to edit choice labels for variables for Zoho CRM:

Modify choice labels for Zoho CRM variables so the choices available for the respondents can understand the choices more easily, without changing the values stored in Zoho CRM.

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. To edit the choice labels click the **Edit** icon next to the existing Zoho CRM configuration.  

![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851b01c4fd37bdeba6fdb6be9a92d97c336f369643cbc15f3f7b35bd820989f10e3d3af9ebdbcde8b49aeaa0dde72e7c21d?inline=true)

1. Click the **Options** menu (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851933148dc7461380d27213925702c8ced6a2f96630fee25ac0a6a2ec876294395bc3987f18c94b6e277d43a338e97d817?inline=true)) and search for the required choice to modify.  
2. Click the **Edit** icon (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851be033cd2b45faabeef9f58b0eabffd93dcdd8c9cbb48dcdd20add13a0d436089d41f5ff1a5fe846273ca1de4f98853db?inline=true)) and edit the label.   

![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851b854fce198bebd2cc069779e4927ad637c0977f320dfc61f67b280945ae3a5554894a7dc274d7ecb085f53a2cb0767c4?inline=true)  

1. Once edited, click **Done** and **Save** .  

### How to remove variables from Zoho CRM parameter fields:

Modify Zoho CRM variable configuration at any point to reflect the latest list of data that is being sent to the survey via variables. You can add or remove variables from the configuration to enable information transfer to the survey.  

1. Select the survey and go to Builder \> Settings \> Variables.   
2. Click on the **Edit** icon (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851d2766996e6e64ceb30f14257fd17a6707777fc59f4d27f02289a7866a3d3076f5253edbe8fc8b724fb32fa10fde5c36c?inline=true)) next to the Zoho CRM.  

![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d85133291dd42d3393a4d58f3bb707619078b9875641057f984f9b769f91588bc31979dea68007cb9c62317405b90f14bc35?inline=true)  

1. Click the **More options** icon (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d8514ff44e6799560e5362b7ad700626a04fedb7b4ab7154275a4af3d7c6d0904a7d510e3af1c3383bd414f70291eef4f61c?inline=true)) next to the variable to be deleted, and click **Delete** .  

![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851257367986c426cf9fdff39fa5976f8c3173cd17be9e6a89f43981783cb950f414741762d071103038f8e6214305fa790?inline=true)

1. Click **Save** .  

### How to delete variable configuration for Zoho CRM parameter fields:

Delete variable configuration for Zoho CRM when you no longer need it. Deleting this configuration will also permanently delete all its associated variables.  

1. Select the survey and go to **Builder \> Settings \> Variables.**   
   2. Click on the **Delete** icon (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d8514f85296ca7a710897373fb70b66244f900f9d795588661b783e9c5e227e74a973a8377e60b6bc914bf01504d2149b8cd?inline=true)) next to the Zoho CRM. Once confirmed click **Delete**.  
   ![Warning](https://static.zohocdn.com/zoho-desk-editor/static/images/caution.png/)  
   **All associated data in existing responses will be deleted. The deleted data cannot be restored.**

![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851d5a4cbdc5ca3c71ab95607b7ffccd48de5a17684a97665df2f2bffa1c11d7229bcd24bb71f7dc1269b9560b4b4723388?inline=true)  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  

1. The mapped variables will no longer be available in your survey.   
2. No changes will be done to the Zoho CRM fields.

