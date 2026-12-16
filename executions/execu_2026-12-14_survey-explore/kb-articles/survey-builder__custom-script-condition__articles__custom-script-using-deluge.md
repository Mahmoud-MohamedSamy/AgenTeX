# Custom Script  using Deluge

Deluge is a scripting language specifically designed for the Zoho ecosystem. It stands for **Data Enriched Language for the Universal Grid Environment** and is tailored to help users automate tasks and customize applications across Zoho's suite of products. [Read more about Deluge](https://www.zoho.com/deluge/).

# **Deluge Custom Scripts for Conditions**

## **How to add the Deluge script for Trigger Email:**

To add a custom script for Trigger Email:

1. Navigate to **Builder \> Hub \> Triggers** and click the**CREATE** Trigger Emails

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57f65b690fe3f415e6dfd8886dd954ecad114807ae2efb4fc5f9975222cfa730f8a7f0fe009a00959c21fc4e1b25070bcf?inline=true)

<br />

2. Click the **ADD CONDITON** button at the top-right corner.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57ab4140311c2251076170ccf0109766e46099c0737064532ef7a9b0e5e5e61c33ccf4392f84c29bd9a8f074465f54b54f?inline=true)

3. Click **If** and select **Deluge script Snippet** .

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5716cda27a7f1d691183c1577e3b4583173f17d3cfbbb6eb698137b26b28fc76f6ed76675925dd134778263b7cf804af13?inline=true)

<br />

4. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.

5. Add your sender email address and other necessary fields to the email settings for triggering the email when the custom script condition returns **True** .

## **How to add a Deluge script for the Survey End Page logic**

To add a custom script for Survey End page logic:

1. Navigate to **Builder \> Settings \>**Survey End page and click **Add Logic** .

2. Click**If** and select **Deluge script Snippet** from the dropdown.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576ee462220f2a2223cb1ef248a43d647d3c34de971f3bc7036dcbad6628f1dba83a1e9e336ebf784083f2eaf8b25886f3?inline=true)

<br />

3. Add the custom script required to run the end page logic. You can also test run the code to ensure the logic works.

4. In the Default Flow, select the page to redirect to when the custom script logic works.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57fe0df131ea2f2b36e406414ab11af9f5a7e68acd8e804458111d10a18f920d81d3176e90ccfd6b797b458d25634ecb0e?inline=true)

<br />

5. Click **SAVE** at the bottom of the page to confirm the changes.

# **Deluge Custom Scripts for Piping**

The Deluge custom script can be used for piping in the *Survey End* page and *Survey Disqualification* page

## **How to add Deluge script in Survey End Page:**

In the Survey End page, the Deluge script can be used for piping in two places, namely in **the custom message** and in **the redirect to a new page** .

1.

   ### Custom Message

To add a custom script for a custom message in the *Survey End* page:

1. Go to **Builder\>Settings\>Survey End Page** , and click on **Add Logic** .

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57bdb3211ece3ca2e404741d6a5ab18dcaa84e5fe47280d950af4dcddac592cd55ef09cabcc3f42823241195901ee27ce7?inline=true)

<br />

2. Click **If** , scroll down, and select **DelugeScript Snippet** .

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576aed3341e6d7041bcfb3591ed3983edf39ef77ce8e3c0e3f360277ae69d151c2fae39fa4d29a5a2258beb4c0eac02ff0?inline=true)

<br />

3. Add the custom script required for piping and test run the code to ensure it works.

4. Choose the desired action when the piping works under the **then** section.

5. Click **SAVE** .

<!-- -->

1.

   ### **Re-direct to a New Page**

To add a custom script to Re-direct to a New Page in the Survey End Page, follow the steps below:

1. Go to **Builder\>Settings\>Survey End Page** , and scroll down to the**Default end page** section. Then choose the **Redirect to a new page** option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5735129be2df0a193151a029774a40d92a9fa1a0307e45c6f819753bce7c2f514ea44d4d84c676868b415ff249664a87e4?inline=true)

<br />

2. Then click on**the Insert Variable** icon, scroll down, and select**Deluge Script** snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573876151bcfffea0eeb819d180cb59bfbab3b913c00eaae9be26b72f38567ea4c8d2a15a81daabd05a8066343c6d034d2?inline=true)

<br />

3. Add the custom script required for piping and test run the code to ensure it works. If it works, click **SAVE** .

4. Add the piping parameter to the URL to which the survey should redirect, and click **SAVE** .

## **How to add Deluge script for** **survey disqualification page**

In the Survey Disqualification page, the Deluge script can be used for piping in two places, namely in the**custom message** and in **redirect to a new page** .

1.

   ### **Custom Message**

To add a custom script for a Custom Message in the Survey Disqualification Page, follow the steps below:

1. Navigate to **Builder \> Settings \>**Survey Disqualification page, and choose the **Custom Message** option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575a1d57c73b2317c69dcd3929b7d7043d3a36bef41e8a07daf09d8bffc34ed665c61facdfccce9fca5d1692854d448f34?inline=true)

<br />

2. Click **Insert Variable** , scroll down, and choose **Deluge Script Snippet** .

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575953da403188ad5a73036317b9af74e48397c993e16c6be565d2fa2f866f0385c1e458bffac8d9d7e2490b4f22d254a1?inline=true)

<br />

3. Add the custom script required for piping in the window that opens and test run the code to ensure it works.

4. Click**SAVE** .

<!-- -->

1.

   ### **Re-direct to a New Page**

To add a custom script to Re-direct to a New Page in the Survey Disqualification Page, follow the steps below:

1. Navigate to **Builder \> Settings \> Survey Disqualification** page, and select the **Redirect to a new page** option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57db94780a3dc99730bb76c81d2d6129d510438947bde994db44a833ba4ca3fe291497a4cdd85c820d8afebd0bd72c03da?inline=true)

<br />

2. Click the**Insert Variable** icon, scroll down, and select**Delugescript Snippet** .

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a303d088bba4c062617008c2fa5c532337a43fe1a2558969d9d8e75568a85fdb640f2bcc8ae7eb1f74308f73cd5f1fa0?inline=true)

3. In the window that opens, add the custom script required for piping and test run the code to ensure it works. If it works, click **SAVE** .

4. Add the piping parameter to the URL to which the survey should redirect, then click **SAVE** .

# Deluge Custom Scripts for Integrations

## How to add a Deluge script for Webhook:

Follow the steps below for adding a Deluge script for Webhook integrations:  

1. Navigate to **Builder \> Hub \> Triggers** and click the CREATE button for Webhook.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5755823d2536080ec67322c505fb4a07ed534492ab4fd172f96d39c6ff7712fa99dccab036c5c077b2eeb4df1a03fb9d46?inline=true)  
2. Provide a name for the Webhook and add the POST URL.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575e17e8308ec922681a7a562521bb9560680b98ac36fa70d50d155e12831d28a1bb96b1c933bff2b0456429e66157d995?inline=true)  
3. In the Request Body, enter a name for the key.  
4. Add the VALUE by scrolling down and selecting Deluge Script from the custom script options  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5782bbaf8dd1331c7c5cb988efddbfb50aa5e808796299b6af3d6c840880a7af9a801882a273f5cff08ed7f4b0fae815f9?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
6. Add the query parameter, also using a custom script if required.  
7. Add the Header details and click **SAV** E.  

## How to add a Deluge script for Power BI:

Follow the steps below for adding a Deluge script for Power BI integrations:  

1. Navigate to **Builder \> Hub \> Integrations** and click the CREATE button for Power BI.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574946506e83bed7e6ed7e23092d7199f40a2668233fa8f167e1ed7501ce12b92072b10b1f0212dda2271b6d9b53e9a1ce?inline=true)  
2. Provide a name for the Power BI and add the POST URL  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57684c40e37dc7c6989383e10163d485ec91a13f47b9006453898ce9ec1d774cd3daeee76b97b58a4d81528dbe85b33c7f?inline=true)  
3. In the Request Body, enter a name for the key. Scroll down and select Javascript from the custom script options.  
4. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
5. Click **SAVE** .  

<br />

## How to add a Deluge script for Zoho CRM:

Follow the steps below for adding a Deluge script for Zoho CRM  

1. Navigate to**Builder \> Hub \> Integrations** and click the **INTEGRATE** button on Zoho CRM.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573799df12d6bfb171d04fbd5076d5b23e8f6888f7df7c19d7720ac26b43dd526d180f1756b58ec62fb472941f32e50602?inline=true)  
2. Select the environment you wish to pass the responses to, then click **NEXT** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5716313ae6888ddb410016dad29a02064848765205b8db554f410e1851080bb91455bbaaf79fbd9c0841d3e673c8619f54?inline=true)  
3. Select the CRM modules from which values should be passed to Zoho survey, using the dropdown button.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57bb5897d6e2ce4c561fb80901fdf6907c8f123fb175cdbaaae6f649a46667bbc11af844732f99b1fd73a7577630757597?inline=true)  
4. Select the type of action that needs to be performed. Under the value to be passed on, scroll down and select **Deluge Script** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577807e9c9850f4c59c92c533d646b07e939a7b35e00a8173a8b40b63a770adcac5ebdb09e66045113bc1c73e1256a87ed?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
6. Click**SAVE** .   

<br />

## How to add a Deluge script for Zoho Recruit

1. Navigate to Builder \> Hub \> Integrations and click theINTEGRATE button on Zoho Recruit.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571e302ecc99f2553e6073412635988c97e017aafe5588ae099b6d1f8fad1b4ef95e7cdf68c21d76fe2ca1520767f1072f?inline=true)  
2. Select the **MODULES** you wish to pass the responses, then clickNEXT.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b570b6e35045dc1acd36c94a827b58ba11dc1d5d5484cb2f18425c8e82bc74594e97031cc8e434f42568214f75abb9badd8?inline=true)  
3. Select the type of action that needs to be performed. Under the value to be passed on, scroll down and select **Deluge Script** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5701d66ffb691474d8566f63c61a2c53c4c7cc1a4409b3afdb11508dc4b964fdab4c174b2fc27a4a029e11f0ea301b9040?inline=true)  
4. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
5. ClickSAVE.  

<br />

## How to add a Deluge script for Google Sheets

Follow the steps below for adding a Deluge script for Google Sheets:  

1. Navigate to**Builder \> Hub \> Integrations** and click the**INTEGRATE** button on Google Sheets.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57f3ebab11eb79f24ea1736cc83552ddde553fd834629715d02ab70c74ee36706011b1b1e1435a6e8706d159da2e37c8de?inline=true)  
2. Select the spreadsheet and questions that need to be integrated and click **NEXT** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a10b32bc7eb8f1e8f9e369b12f60897b7aee0c225560aa4147d56db4bbaa405044f61b35efc12baf888ffc0152ca0b47?inline=true)  
3. In the Google Sheet integration page, click the**+** button.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57f995aaba8b58cc9cddfa41d1d84dc361769c2a2a214c46df3b85c46db4cb0885ca25336b0f637de96ec87ad05c36236d?inline=true)  
4. Under Select question, scroll down and select**Deluge script** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5710c23e25bd65d902ef66310be34c47f78e5565bae266dcac8440c8cca74c724d7583e6c6c0824483cf8e0ce2a56c9dd6?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575a16b7968be5926bffc6b0d9a34f2e7a7edd994551ab23ba1e30473b17aa4b57eed61bdd07c5db903d8f996a528ebefd?inline=true)  
6. Click **SAVE**   

<br />

## How to add a Deluge script for Zoho Sheets

Follow the steps below for adding a Deluge script for Zoho Sheets:  

1. Navigate to**Builder \> Hub \> Integrations** and click the **INTEGRATE** button on Zoho Sheets.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57428ee2aa944706d5cef94ab61258afa7b7883ea571e3de263b58c3dcb800677f9f17f6ec5b2558fb952cf4f39d43ae3f?inline=true)  
2. Select the spreadsheet and questions that need to be integrated and click**NEXT.** ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575b4caf2d7d51f580c8f23d5ab1c8e740516875315d3a20985436f7015343cdd53c66428be0a26a70389eb38c04b5f95a?inline=true)  
3. In the Zoho Sheet integration page, click the**+** button. Depending on the number of questions, you may need to scroll down.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573c4151ce5666c8a6ebdacba3da02a2db33c7fe8651dab8e01a9955e63255fe0fdf2a08fa73219a8c05c7c750a255ab71?inline=true)  
4. Under Select question, scroll down and select **Deluge script** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574812b7b6ff3dff2910ff0b41dbbb36cedde4675a74b48f7b82095042cd097e560f59cd2720233588672c5c52a6048c4f?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574e27532c78311dd8823225d14e4167813325951d3635916deb831a79cf26ab5f918e741881d8c3360450991c596570f1?inline=true)  
6. Click SAVE  

# **Points To Note**

The following keywords are restricted to be saved in Deluge :

|----------|------------|------|-------------|
| sendmail | posttochat | zoho | integration |

# **Sample Reference**

A sample reference Deluge script snippet code demonstrating a simple condition using an if statement.  
The provided Deluge code snippet demonstrates a simple condition using an if statement.  
This code snippet checks a specific response value and returns true if it matches the string 'Single'.  

**if(application.get('survey').get('question').get('C').get('response') == 'Single' )**

**{**

**return true;**  
**}**  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)**Note:**  
You can read here more about [built-in Deluge](https://www.zoho.com/deluge/help/built-in-functions.html) functions. You can only use [text functions](https://dre.zoho.com/help/#textfunctions), [Date- Time functions](https://dre.zoho.com/help/#date-timefunctions), [Number functions](https://dre.zoho.com/help/#numberfunctions) and some [Common functions.](https://dre.zoho.com/help/#commonfunction)

