# Create Variables to Fetch Data using Deluge Script

## Overview

Use a Deluge script to bring data from other systems into your survey as variables. The script runs when the survey loads and returns values which are saved as variables. You can use these variables to prepopulate fields, pipe values into questions, validate responses, and include the data in your reports.  
Deluge is Zoho's scripting language, so you can write the logic in the survey builder itself, including connections to Zoho apps and other services.  

### How to create variables to fetch data using Deluge Script:

1. Select the survey and go to **Builder \> Settings \> Variables** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7979bfef3a60359208105337a3d9fa02a39141c2e3c7a5cd82dd229a90f2127d8cf1d0c7687fbd16b7ab04e33b19a4624b9?inline=true)

1. Click **Create Variable** .  
2. Select source as **Deluge Script** . Click **Next** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7974b1e88bf53980a8a14c1064579adb69ffdacf7c426e092cf392cd26a6389dfda2fc5f87c3c6f906a6371b66741612253?inline=true)

1. Enter the following details in the create variable window:  
   1. **Variable Name** : Enter a variable name.   
   2. **Label** : Enter a description for the variable. This will be used in the Deluge Script code snippet.  
   3. **Type** : Select the [data type format](https://help.zoho.com/portal/en/kb/survey/settings/variables/select-the-data-format-for-variables-configuration/articles/select-the-data-format-for-the-variables)from the dropdown list. You can choose from text, email, number, date or choice.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79797e60b931e21bf0ec35718f2481f0e552d057758de719be96408b54de939dbeb2d7163bca7d466ecf308bbb2947b5491?inline=true)

1. Enter the required code in the Deluge Script code snippet.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7970362082b0c6d3a39f1977cfecf341d5e5bf0430d9b2cc23d8c3834a88ae38ca341a4b706913b436f7a459e04a02f5202?inline=true)

1. Click **Test with sample data** to execute the code.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797db3d91c31da3cc2277523e87cbe80c16e55a818a63a3d70e8deefb9863c66d48c82cf93800b14d18f1c362b39074832b?inline=true)

1. Enter the sample data and click **Run** to execute the code.   
2. Click **Regenerate** to refresh the sample data used to test the script. Select **Run** to execute the script with this data and view the result.

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7975dc36447adec755e0bc6d98d9a2681c15a42cdae668ac3ded0d1fc640d0b0deed73855379ac508ef4e4450988d0899f0?inline=true)

1. Click**Insert Variable** to include configured variables from other sources in Deluge Script.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79763b397dcc28ad30f97bcfd9dcf1fe3fc60bf92117adab2bf06f01e7fea835484827856204348bd1f446a56cb5626fcfd?inline=true)

1. For more information click [Help](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/custom-script-condition/articles/custom-script-variable).

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797ab6c510c4bcb3a00b78963e622023ef7d68517ad074571763e5f08539991badd5d995cb48834beeedb571b6430448fad?inline=true)

1. Click Save.  

### How to add a new variable to the Deluge Script:

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. Click the **Edit** icon next to Deluge Script.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797d7afcb8f36626d9c9f040355ea36edc5c1a6efc11e4cfa7a687cf98febb0aa294fbe6fdf52f70b2f3ac43ccf6957d4ca?inline=true)

1. Click **Add Variable** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797c5076ee673b292f5b70402dcaa3f39e589dec38290a61a6cb6259f992d406eb82a59e0fc005b7051620ffb6781c80c08?inline=true)  

1. Enter the details for the following fields:  
   1. Variable Name: Enter the name of the variable. Variable names can't contain spaces. Use only letters (A--Z, a--z), numbers (0--9), periods (.), underscores (_), and hyphens (-).  
   2. Label: Enter a description for the variable. This variable label will be used throughout the survey to reference the variable.  
   3. Type: Select the [data format](https://help.zoho.com/portal/en/kb/survey/settings/variables/select-the-data-format-for-variables-configuration/articles/select-the-data-format-for-the-variables)of the variables.  
2. Click Save.  

### How to edit variable configuration for Deluge Script:

Add, delete or modify the variables to update the configuration when the data you fetch changes. Rename the variable names, modify the labels as per latest requirements, mark variables as ePHI, or encrypt answers to mask information.   

1. Select the survey and go to **Builder \> Settings \> Deluge Script \> Edit** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797fda271dead62babb6918b648fd16297ee028993cfc507d3f0c3efde4cff341e77a03d06b38ac6f237feda74debc5e906?inline=true)

1. Edit variables from the configured list.   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797119451008d164c20476c10f45d4298b57fd8d88d70d14553460cf70c89a744e2cd03473c7265aada024433b4a8154146?inline=true)

1. Run the code snippet. The latest result is displayed in Result window. By changing the input value, click **Regenerate** to default all sample values.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79703508b215d5104c721e5eec5f1442e78a7b1043fffcbc9cedcce5a6ab893a243a69c24a6d06adc053e6b2bc9c0653e77?inline=true)

1. Click **Save** .  

### How to edit choice labels for variables in Deluge Script:

Modify choice labels for Deluge Script variables so the choices available for the respondents is easier to understand the field without changing the values stored in script.  

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. Click the **Edit** icon next to the Deluge Script.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797f45ec58af7f243157e9949d63be1e07ccd6c6aa288cc1f6ad38796811ef1b0e78544e859a054a9d469105a775884d022?inline=true)

1. Click the Options menu (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797cd91099171e1212822456c58ed5aafd1f8bd26ba3c9b7b4000e47c816ee71d2d02a6cbf7e63a100fb2c70af77dfe89bf?inline=true)) and modify the required choice.  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79741297204e9662edbe2e2644758861ecd215075b77e7c698c281e544f83c15b5bbfabf6d5dd121a358f069141a478536c?inline=true)

1. Once edited, click **Done** and click **Save** .   

### How to remove variables from Deluge Script configuration:

Modify Deluge Script variable configuration at any point to reflect the latest list of data that is being sent to the survey via variables. You can add or remove variables from the configuration to enable information transfer to the survey.  

1. Select the survey and go to **Builder \> Settings \> Variables** .  
2. Click the **Edit** icon(![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d851d2766996e6e64ceb30f14257fd17a6707777fc59f4d27f02289a7866a3d3076f5253edbe8fc8b724fb32fa10fde5c36c?inline=true)) next to the Deluge Script.   

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797f9618bf8db34ac517fec2cbd5c4ff420bcdb3071fe1b10b963de655032990964da6d9804c8017e78a06de310b412dfe2?inline=true)  

1. Click the **More** **Options** icon (![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e7976d0deb5d415622e6ef9bdb0a5e1ff9e11d11447304c2b43b56295f95ccc6e1a17a89eaf50f68c9608b1adb1b90bd6910?inline=true)) and select **Delete** .  

![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e797a4a4f64762cc160623afbf3d736e2193318541fcf732fe1cf341db1807ff1ac1ae357318002ba9108e8b2ca5e64c2696?inline=true)

1. Click **Save** .  

### How to delete variable configuration for Deluge Script parameter fields:

Delete variable configuration for the Deluge Script when you no longer need it. Deleting this configuration will also permanently delete all its associated variables.  

1. Select the survey and go to **Builder \> Settings \> Variables** .   
2. Click on the **Delete** icon (![](https://desk.zoho.in/galleryDocuments/edbsnf4af7bd6b2b28ca642eb366f8525d8514f85296ca7a710897373fb70b66244f900f9d795588661b783e9c5e227e74a973a8377e60b6bc914bf01504d2149b8cd?inline=true)) next to the Deluge Script. Once confirmed click **Delete** .  

![Warning](https://static.zohocdn.com/zoho-desk-editor/static/images/caution.png/)  
All associated data in existing responses will be deleted. The deleted data cannot be restored.  
![](https://desk.zoho.in/galleryDocuments/edbsn77546f27948a376e9a7b987d35d2e79745c2ec69e616b4b5caef134cf63e5bebc84b195a06b8d2769623f5e6164ecdd784e323f7fe0de5466a7aecc07421df52?inline=true)  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
The mapped variables will no longer be available in your survey.

