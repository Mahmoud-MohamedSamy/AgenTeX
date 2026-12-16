# Custom Script using JavaScript

JavaScript is a powerful and widely-adopted programming language that excels in client-side scripting within web browsers. It allows developers to create dynamic and interactive web applications. In Zoho Survey, you can leverage JavaScript for implementing conditions and piping within various modules, enhancing the customization and functionality of your surveys. This capability enables you to tailor the user experience based on responses, making your surveys more engaging and effective.

# JavaScript for Conditions

## How to add JavaScript for Question Display logic:

To add a custom script in question:

1. Go to Builder\>Editor and add the question type you'd like to use on the Survey Builder page using drag and drop or clicking on it in the left pane.

2. Click on the Insert Variable dropdown in the top-right corner and choose JavaScript Snippet.

   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57ae0fa5c7135c127b9b0cd782b3b54db02add1f19f6eabdac0fbed0c70b7d7e496ec7713646578b2cc6fd4211c538213e?inline=true)

   <br />

<!-- -->

4. Enter the code. Click insert variable(inside one) to use built-in functions in your code.

5. Click Test with sample data.  

6. Click the Run button and check your result.  

7. Click the Save button.

## How to add a JavaScript for Answer display logic :

To add a custom script for answer display logic:

1. Go to Builder\>Editor and add the question type you'd like to use on the Survey Builder page by drag and drop or clicking on it in the left pane.

2. Navigate to Answer Display Logic and click Add Logic.

   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5775865c462398d72ee70faebecba361f1c257f316e4279a55c62fc755b0fc4339d46e691a1b8b80c96e143244633457e1?inline=true)

   <br />

<!-- -->

3. Click If and select the JavaScript snippet.

4. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a790dca7b7f7df9351b50aa89c2059fdd3bf4ec0472b4e3f790fdca962e2968299e262cedeebbf13b0e46220d566db9d?inline=true)![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571c78d18fcdabe5bb5d4b5df62c46d9d7ffb09b6cdbe65036e97b1c26bae7f2461d9809324fdec6540fa4c7eeccc2cb6f?inline=true)

5. Click UPDATE and SAVE the code.

How to add a JavaScript for Page Skip logic :

To add a custom script for Page Skip Logic:

1. Go to Builder\>Editor and click the Logic icon at the top-right corner of the page. Select Page Skip Logic.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57fbdab761bd1a40d31e30e661af5b602fc3c92199348fe21112c500857b40cfc796ba757cfbef8725ee2c95f9125430ca?inline=true)

<br />

2. In the new window, click Add Condition. Click If and select JavaScript Snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578cfaaf16ca057552ee7352595fc237b4d470a3e796a684b6c3e624c7a8ea30343fd7f615b8cf8e1492d7c58d9eefcb1f?inline=true)

<br />

3. Add the required custom script. You can also test run the code to ensure the logic works.

4. In the Default Flow, select the page to skip when the custom script logic works.

How to add a JavaScript for Trigger Email:   

To add a custom script for Trigger Email:

1. Go to Builder\>Hub\>Triggers and click the CREATE Trigger Emails.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576ceea2aee0e5d49b89faa3033945bc6b0dad97c62fabf70aed81fb3c81185ec6f170163a15211e2b998a26787ecc223f?inline=true)

<br />

2. Click the ADD CONDITON button at the top-right corner.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b573b04db784f0dd40a3e1afdf848c50508c473403dcfc40b56b95dfb5b2fe2e365d8b51bd5a15aee2741166c1fc8439827?inline=true)

3. Click If and select JavaScript Snippet.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5701fe88dd064020a4ae92b3fcc58c77eb453f4fec708c380c0b94b1cae2aaf48d77e9d7705244d6687befd8c4a7b55f09?inline=true)

4. Add the required custom script. You can also test run the code to ensure the logic works.

5. Add your sender email address andany other necessary fields to the email settings for sending the email when the custom script condition returns True.

How to add a JavaScript for the Survey End Page logic:

To add a custom script for Survey End page logic:

1. Go to Builder\>Settings\>Survey End page and click Add Logic.

2. Click If and select Javascript snippet from the dropdown.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579bdec13cc9592db1e5e2ef13bebcfa9ab77ff95f50ea0b3ff2f1e6130afc55d90d758cc8f1d689d9a7263f72e379335f?inline=true)

<br />

3. Add the required custom script. You can also test run the code to ensure the logic works.

4. In the Default Flow, select the page to skip when the custom script logic works.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57d06a0061136cfd160f5396199917901ac31877c5724e26fb5cbe9402abbb665cf24e03187251dceefbc0e0dcc8ebbd45?inline=true)

<br />

5. Click SAVE at the bottom of the page to confirm the changes.

# JavaScript for Piping

## 1. Survey End Page

JavaScript can be used for piping in 2 places, namely in the Custom message and in Re-direct to a new page when it comes to the Survey End Page customization.

1.

   ### Custom Message

To add a custom script for a custom message in the Survey End page:

1. Go to Builder\>Settings\>Survey End Page and click Add Logic.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57377f5e999f48b26b4d052321c44f97d2c10c0b3515eb6469bcdcc0e40369c64a00013d92457621cf505f67cd010cd000?inline=true)

<br />

2. Click If, scroll down, and select Javascript Snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57264b152e0979781f8d4c939fcda87d42c8e2010e958427803b28f112d086f90a6da77b81628e265b93469255f45c87f3?inline=true)

<br />

3. Add the custom script required for piping and test run the code to ensure it works.

4. Choose the desired action when the piping works under the then section.

5. Click SAVE.

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57dce33cb471a9f027ba90a29af213a4a98da7518deb1b1af989fd924598f8dc920d9d2e82ff5e45215eb3a64124610941?inline=true)

1.

   ### Re-direct to a New Page

To add a custom script to redirect to a new page in the Survey End page:

1. Go to Builder\>Settings\>Survey End Page and scroll down to the Default end page section. Choose the Redirect to a new page option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574a885f3751e19234199404cc625ebcc18f2dae5a176fc9aa3b6b459a69a26452228f6d33de0c64575e4240b9ec50b14c?inline=true)

<br />

2. Click the Insert Variable icon, scroll down, and select Javascript Snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b2e9ac04ebb54b5e53be360245da76a5a86c85f17ab1779915c17dd0ddae92d1922c35ad89a0f758fdf7cdb2513fc752?inline=true)

<br />

3. Add the custom script required for piping, then test run the code to ensure it works. If it works, click SAVE.

4. Add the piping parameter to the URL to which the survey should redirect, then click SAVE.

## 2. Survey Disqualification page

1.

   ### Custom Message

For adding a custom script for a Custom Message in the Survey Disqualification Page, follow the steps below:

1. Go to Builder\>Settings\>Survey Disqualification Page and choose the Custom Message option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b572e72425cc0d77f15fec845b3817ab899d106d908e10e7b875313dd16dff56a65d29bb7cc6ec1237e42f6bf71ee1e5eed?inline=true)

<br />

2. Click Insert Variable, scroll down, and choose Javascript Snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577feb8f798194b00e40ccf70918ecc06b6f49af866530ca8b496617d585a4c95ef949e4b75585f8772d942284236030f5?inline=true)

<br />

3. Add the custom script required for piping in the window that opens, then test run the code to ensure it works. Then click SAVE.

   1.

      ### Re-direct to a New Page

To add a custom script to redirect to a new page in the Survey Disqualification page:

1. Go to Builder\>Settings\>Survey Disqualification Page and select the Redirect to a new page option.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579d04a2a9e1ad2c591592447d12ad3247eeff5d4019272c760375d8b5d516bd07684f745087f158d3bdf08076d52f70a8?inline=true)

<br />

2. Click the Insert Variable icon, scroll down, and select Javascript Snippet.

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577414993fda1794270dd308f10aaae9d2c20dc55b72561b815e6278c0259a1ece019a47b17f2794300e0ca12de6f12d2a?inline=true)

<br />

3. In the window that opens, add the custom script required for piping and test run the code to ensure it works. If it works, click SAVE.

4. Add the piping parameter to the URL to which the survey should redirect, then click SAVE.  

# Javascript for Integrations

## How to add JavaScript for Webhook:

Follow the steps below for adding a JavaScript script for Webhook integrations:  

1. Navigate to **Builder \> Hub \> Triggers** and click the **CREATE** button for Webhook.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575439b75ef090365f1f6212e64328cda35f50d47515c1514c2c7a4ba2584041bfba6eb0f73a3018caeab102019f999ff6?inline=true)  
2. Provide a name for the Webhook and add the **POST URL** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578619db25f694754ad21b674f977562c43eefce56ca7e9c45cd931c889dab18d57d9105eaf1f671c53fd22c38e429f4db?inline=true)  
3. Enter a name in the Request Body for the key.  
4. Add the value subsequently by scrolling down and selecting Javascript from the custom script options  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e23a51baa25c224ba23cad58c07e26c53cf9ab27e7d3aa6572f75a846bce9cfbdf87d44da3ed7fbd450e0cc929e23915?inline=true)
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
6. Add the query parameter also using a custom script if required.  
7. Add the Header details and click**SAVE** .  

<br />

## How to add JavaScript for Power BI:

1. Follow the steps below for adding a JavaScript for Power BI integrations:  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57cdc2cbc127a34979ca448083a5ca836ac7f2045051be971f6d0b90598a86f6954f5937a496baedffc42cd1d56c9174b3?inline=true)  
2. Navigate to**Builder \> Hub \> Integrations** and click the CREATE button for**Power BI.** ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a90c521e8fb40ade66b3d7b76e13652e70212b54293bdcd4f33762db0dacc82054755a3dfe0532043a35b572a54879ec?inline=true)  
3. Provide a name for the Power BI and add the **POST URL.** ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571106f56948d39c1c203e854eb97637140899a4b16418ba2058b3ad7b1aeb6652e8bd23df1a55c5c9e810de61210483da?inline=true)  
4. In the Request Body, enter a name for the key. Subsequently, scroll down and select Javascript from the custom script options.  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
6. Click **SAVE** .  

<br />

## How to add JavaScript for Zoho CRM:

1. Navigate to Builder \> Hub \> Integrations and click theINTEGRATE button in Zoho CRM  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5712da03d403284b3f9d23f44b3fea965d6b72f01118089600ca3c4d75beaad79eaa68e89a373140f92a8fd8c64fab85e9?inline=true)  
2. Select the environment you wish to pass the responses, then click**NEXT** **.** ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57133a0c09dfb3e502edebc163131d4105a12129d4fb8e182b0db3bf552e9139c3215773721a0eae4287139f4f5ab4afc2?inline=true)  
3. Select the CRM modules from which values should be passed to Zoho survey using the dropdown button.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b575d5452ca39852598d5bf5082509066e4235358049822f90f28fd0b670675304b7bb74250f89fe2d8cd157b1415c1fd4b?inline=true)  
4. Select the type of action that needs to be performed. Under the value to be passed on, scroll down and select**Javascript** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57fa449b9aa26e3eef24c10056562856a925555a99782acd2e3f9445054a3f59b9e5cd8e588f18b47ce8720caaba79c8ba?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
6. Click**SAVE** .  

## How to add JavaScript for Zoho Recruit:

1. Navigate to **Builder \> Hub \> Integrations** and click the **INTEGRATE** button on Zoho Recruit.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b570ef63250862e27c9b9d4b4d9d1b5350e0a136b6e1a581a3aac34b92d767e7d7fb21f89a3c71a85e96fcd92a447396dc3?inline=true)  
2. Select the MODULES you wish to pass the responses, then click **NEXT** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579c347224078584a29356f700b1c525226273e7144ca541d4452affe4dccdfce57902ceae508d917cb3e5b89a7b77d5e2?inline=true)  
3. Select the type of action that needs to be performed. Under the value to be passed on, scroll down and select **Javascript** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b578c31e9d44efe31a3f8685a6d37a7caba198a7323c339b064dc59266915bba2fd1d1f1f5ba0a71c68704f3cf4639851ab?inline=true)  
4. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
5. Click **SAVE** .  

<br />

## How to add JavaScript for Google Sheets

1. Navigate to **Builder \> Hub \> Integrations** and click the **INTEGRATE** button on Google Sheets.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e0a62a3d177d217e7a404aab59d3e3cab2386abb31515eab6b779ae218dba05f35c0a6026ecc7c5e72ed1b04caac7c36?inline=true)  
2. Select the spreadsheet and questions that need to be integrated and click **NEXT.** ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a1b901590eb915c705e199769a36fe86913a077e692f72b99fef581702bdc3ac582b40219b0e70d79e20cfce33f6f70f?inline=true)  
3. In the Google Sheet integration page, click the **+** button.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57793f86a6e0544327821bcd02ba5aab8d64dd36013a4f9fbfda68d464570e4ab14b66b641927531791fb6b569d4eb7ef7?inline=true)  
4. Under select question, scroll down and select**Javascript** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57cf01bff799210d77faaa0f0c8fefe9962c842f866ec790283c68915694d4a02121ccc3807828c8cc7c047e628b4ca9e3?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577529a6288f3d01d74d618b354ce51ff234774eb3927baf6efc6a56bd2cde2c59f82b89cd00b8620933923f384b198e04?inline=true)  
6. Finally, click **SAVE.**   

## How to add JavaScript for Zoho Sheets

1. Navigate to**Builder \> Hub \> Integrations** and click the **INTEGRATE** button In Zoho Sheets.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57154e3b9c5f5b695215e184be56bf3104935edbf322837a6de66a04cc4522d4432ecebf4d40e495969f9a13eb69152898?inline=true)  
2. Select the spreadsheet and questions that need to be integrated and click **NEXT** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5770d81d7f977b4f4d9a1de544903c7aae18a73b90b2bb0a62a07df918160368a940520176f548f3855ea44c6b347984e7?inline=true)  
3. In the Zoho Sheet integration page, click the**+** button. You may need to scroll down, depending on the number of questions.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a407f59f8f63717b57d9cb2ce4d8b43f2ae8b16bffc5cf42ddd19951f191ea9cc9fa403599618fc8646b49793c8e19bb?inline=true)  
4. Under Select question, scroll down and select **Javascript** from the custom script options.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b572b0ee7434ef843349b0d5130e628c82de14f6515488cfd22853d8726b096ee6f01439ad8596377d143bbcd4431158d6f?inline=true)  
5. Add the custom script required to run the required logic. You can also test run the code to ensure the logic works.  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574561798e11b60ba81d205008f749db44e4698c27eb1da4a956d3ea0f89c2bb4c16c136cd2f3e5fa15590dbcda299745d?inline=true)  
6. Click **SAVE.**   

# Points To Note

The following keywords are restricted to be saved in JavaScript :

<br />

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5754f53ec68aaeb647e0dd7b4af1a0e663b82c7056aad558eb0e71c005450f02e8f02f675c744485c6e64e531a42b48c3d?inline=true)

<br />

|----------------|--------------|----------------|---------------|
| console        | window       | alert          | this          |
| self           | new          | class          | await         |
| worker         | debugger     | async          | import        |
| export         | try          | catch          | throw         |
| finally        | resolve      | reject         | super         |
| extends        | pause        | play           | then          |
| remove         | object       | function       | promise       |
| globalThis     | image        | xmlhttprequest | xmldocument   |
| geolocation    | formdata     | file           | event         |
| websocket      | urlpattern   | formdata       | document      |
| sessionstorage | localstorage | cookie         | clearinterval |
| usb            | cleartimeout | postmessage    | prompt        |
| setintervals   | settimeout   | cache          | bluetooth     |
| payment        | otp          | database       | global_object |
| eval           | arguements   | global-fucn    | canvas        |
| strict         | audio        | navigation     | navigator     |

* While using script conditions in URL Parameter, you must enter the param value inside square brackets \[\]. For example, application. survey.urlparam \["userName"\] in JavaScript, because special characters are not allowed in the JSON key in dot notation.

* To avoid syntax errors, javascript code should contain javascript syntax, and it should always end either with a semicolon or be properly wrapped inside curly braces.

# Sample Reference

A sample reference Java script snippet code to achieve a simple [arithmetic](https://www.zoho.com/deluge/help/operators/arithmetic-operators.html) operation :  
The given code combines arithmetic operations and conditional statements to make decisions based on the values of certain variables or expressions.

var rating = application.survey.question.C.response + application.survey.question.D.response;

if (application.survey.question.A.response == "Single"

application.survey.question.B.response == 2)

{

return true;

}

else if (rating \> 10)

{

return true;

