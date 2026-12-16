# Skip Logic

Applying logic to a survey can help you define how your respondents will move through the [questions](https://help.zoho.com/portal/en/kb/survey/survey-builder/question-types). Using their answers, you can route them to a different page or hide irrelevant questions altogether. This helps shorten the survey for respondents who do not fit your criteria.  
Types of logic:  

1. [Question Display Logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Display_Logic)  
2. [Answer Display Logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Answer_Display_Logic)
3. [Page Skip Logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Page_Skip_Logic)
4. [Disqualification Logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Disqualification_Logic)

## Question Display Logic

The display logic functions in such a way that you can display or hide a question based on the following options:  

1. Always display the question  
2. Always hide the question  
3. Display the question based on a condition  
4. Hide the question based on a condition  

The display logic supports multiple logic conditions using *And/Or* in a single question. You can also group the conditions to set up the order of execution. There is also a provision to copy the condition and apply it to another question in the same survey and vice versa. While using display logic, you can also include [variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) from external sources to set up the conditions to either hide or display a question.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576e8f57576fc84c6a1200dd3ef4680b0e0735687a62281df512e56e4413b571f9f1aa630de1a4735d4fba1570f594b29f?inline=true)  
Let's say you ask your respondents to state their opinion on the effects of smoking on one's health, but you actually want to find out if they have had any health concerns due to passive or active smoking and if they need help in addressing it. You could ask questions related to this and add display logic for each of them to display or hide the question based on their responses. If the respondents choose to get in touch with you to address this, for example, they would be directed to more questions related to collecting their contact details or any such relevant information.   
An example for using variables in display logic, suppose you're running a customer feedback survey and passing each respondent's plan type (for example, Free or Premium) through a variable. Add display logic to the question "How satisfied are you with our priority support?" so it appears only when the plan variable equals Premium. Free-plan respondents never see it, which keeps their survey shorter and your data relevant.  
**Pre-requisites:**  
[Configure the variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) based on the source to use them in question display logic.

### To apply logic to a question:

1. Hover over the question that you want to apply the logic to, then click ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvbaa240594bf94f4b8afd9afa90311289).  
2. Click **Display Logic** . You can also click the question to edit and select the *Display Logic* tab.  
3. Click the dropdown and select the display/hide option for the question.  
   1. Always display this question  
   2. Never display this question  
   3. Display this question only if a certain condition is met  
   4. Hide this question only if a certain condition is met  
4. If you select **Display this question only if a certain condition is met** , or **Hide this question only if a certain condition is met** , the *Condition* section will be displayed.  
5. Select a question in the *Subject* list.   
6. Select a condition in the *Condition* list. You can set the conditions in the following ways:  
   1. **Using Questions:** To set conditions using survey questions, select the required question from the dropdown list
   2. **Using Variables:** To set conditions using variables, select the variable from the conditions dropdown list for each source and set the required conditions.  
   3. ![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa213b305873c57fe79ede4547f8ecc07e5a3337487091c9eb53c85a40cda8aafaaf2e60c681c33849c6ff1f7981e6575ee4?inline=true)
   4. 
   5. ![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa2113162c01a874d70f2d3a3cb3979dade3a4aae00bea0d5ab98e9dd1a545f176aada9fdbcf47b3d7adff8d295dfce504bc?inline=true)
      * **Using JavaScript Snippet** : Create custom scripts using JavaScript and include variables in them. Select **Javascript** **Snippet** from the condition dropdown list. Then, include the variables in the Javascript code snippet using the **Insert Variable** dropdown list.

   6. 
   7. ![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa21df71b501711d012cd3a503de1f9e405cfcb36ce9709a2b747b5448f2b6894f461510a3597ff93b68c2e329da21b343c7?inline=true)
7. Type in or choose the answer you're looking for in the *Operand* box.   
8. Click **+** to add multiple conditions.  

   |-----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
   | **Note** Multiple conditions work in a pattern similar to this: (((((C1 and/or C2) and/or C3) and/or C4) and/or C5) and/or ...) where C1, C2, C3, ... are conditions. |

   <br />

9. Click **X** to remove conditions.  
10. Click **And/Or** to connect multiple conditions.  
11. Click **Save** .  

<br />

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:  
Only [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) are available in the condition box.  

### To edit the condition pattern:

1. After adding logic conditions, click **Edit** in the *Condition Pattern* section. The *Condition Pattern* section will appear only if you add more than two conditions. You can also include variables as part of the conditions.  
2. Edit the *condition IDs* (C1, C2, C3...) and *And/Or* , as required.  
3. Click **Apply** . Any changes made in the *Condition Pattern* section get reflected in the *Condition* section, and vice versa.  
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b2748731a69fd2a15e3dd9127d2393e2253923b8445de34e5a1ffa5105279e59b53cb4fddddf328f04f79a722376548e?inline=true)  

### To copy the condition to another question:

1. Click **copy the same display logic** .  
2. Select the questions you'd like to apply the logic to.  
3. Click **Done** . This condition will be applied to the selected questions upon saving the logic.  
> ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv6478dbdc36db42abab0928efb02c67a4)  
>
> |----------------------------------------------------------------------------------------------------------------------------|
> | **Note** If you had applied any logic to those questions previously, the new logic will overwrite them upon clicking Save. |
>
> <br />
>
### To copy a condition from another question:

1. Click **Copy condition from other questions** .  
2. Select the question from the dropdown list.  
3. You can edit the condition by updating the options in the *Subject* , *Condition* , and *Operand* fields respectively.  
4. Click **+** to add multiple conditions.  
5. Click**X** to remove conditions.  
6. Click **And/Or** to connect multiple conditions.  
7. Click **Save** .  

> ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv3e83bed83e0140149617a757b16cd3c1)  

### To view a logic you have added:

1. In the survey builder, hover over the question you'd like to view the logic.  
2. Click the ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/Logic-2-survey2x.png) button and select **Display Logic** .   
3. You can also click ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcve3efa46a1fb14479a17d8d4f05d04dfc) at the bottom right end of the question to view the logic options you have added.  

### Should a mandatory question be answered if it is part of a skip logic?

No, you needn't answer a mandatory question if the logic skips it. For example, assume that I have question A in my survey, and it has a, b, c, and d as answer options. I apply logic to this question to move to question B, only if option c is answered. Also, question B has been marked as a mandatory question. If the user selects option c, then the follow-up question B is shown and it is mandatory to answer. However, if the user answers anything other than option c, as per the logic, the follow-up question will be skipped (even if it's marked as mandatory).  

## Answer Display Logic

You can apply display logic to answer fields (choices, 'Comments' and 'Not Applicable' fields) to display or hide an answer field based on the following conditions:  

1. Display these choices only when a certain condition is met  
2. Hide these choices only when a certain condition is met - This comes in handy when the customer wants to remove a certain answer from the survey form but wants to retain the responses  
3. Never display these choices

You can add multiple conditions to a single question and connect them using And/Or. Conditions can be based on answers to previous questions or on variable values, such as those passed through URL parameters, Zoho CRM, Zoho Recruit, HubSpot, or Deluge scripts. You can also group conditions to control the order in which they run.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5733f771ce5ed725ff0ff2ca7af98c264ed8b1a9b52054a94515e07bfa766bb105f8088ba0b04c005de22a9796c88e35a8?inline=true)  
For example, in a vaccination registration form, the users would want to know the available vaccination centres present in their location. By using answer display logic, they can find the available centres in their area instead of all the centres in the list.  

|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Note** If all the answer choices for a particular question are hidden after applying answer display logic or if the number of choices/rows/columns available is less than the required options (when the mandatory question option is enabled), then that question will be hidden. |

<br />

**Pre-requisites:**  
[Configure the variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) based on the source to use them in answer display logic.

### To apply a logic condition to an answer choice:

1. Click the question that you want to apply the answer display logic to, and select the *Answer Display Logic* tab. You could also hover over the question and select **Actions** \> **Display Logic** to get there.  
2. Click **Add Logic** .  
3. Choose a display/hide condition from the dropdown list.  
4. Click **Select Choice** to add the choices you want to display or hide.  
5. Click the *If* dropdown and select an appropriate option.  
6. Select a condition in the *Condition* list from the following:  
   1. **Using Variables** : To set conditions using variables, select the variable from the conditions dropdown list for each source and set the required conditions.  

![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa21bcc30f7bae9b8fe7dc0b48a50d413d6464f54b7dbbea603b1f9eb56deed7aa23b60a1061a5675f935dc765d8057e0b61?inline=true)  
2. **Using****JavaScript Snippet:**Createcustom scripts using JavaScript and include variables in them.   

   1. Select **Javascript Snippet** from the condition dropdown list. Then, include the variables in the Javascript code snippet using the **Insert Variable** dropdown list.  

![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa2104947f8fdbb98db0c6492713cdb899749bba4f7371e8876ed6909d4028a375a3c7d4be21e9d34a32945dd0264724e3fe?inline=true)  
![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa2144b2e268b4eb70469395d40fdcd2cb38338387ff587c401a3f0ccc021cd9dd9b766cdb994985f9b51d048ad433a109be?inline=true)  
2. Click **Test with sample data** to execute the code.  

![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa210c09f25104ee16ab71ee98b0498622b271fe28b09d3ccb3bc89379a58bad6f77e6b29220da452d03216a4d3d36086e31?inline=true)  
3. Enter the sample data and click **Run** to execute the code.   

![](https://desk.zoho.in/galleryDocuments/edbsn73b28da52bd7b23bcf0bd99f39affa21860a0be4933f1e8062303deb039865d007a32391fb1cb9fa18c3111b0f0860aaf66150fbfd4b35c1645de1799bf16ff4?inline=true)  
4. Click Regenerate to refresh the sample data used to test the script.  

5. Select Run to execute the script with this data and view the result.

1. Type in or choose the answer you're looking for in the Operand box.  
2. Click + to add multiple conditions.   
3. Click X to remove conditions.  
4. Click And/Or to connect multiple conditions.  
5. Click Save.  

### To edit the condition pattern:

1. After adding the answer display logic conditions, click **Edit** in the *Condition Pattern* section. The *Condition Pattern* section will appear only if you add more than two conditions.   
2. Edit the *condition IDs* (C1, C2, C3...) and *And/Or* , as required. You can also use variables as part of the condition.  
3. Click **Apply** . Any changes made in the *Condition Pattern* section get reflected in the *Condition* section, and vice versa.
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57dafd8b217be368ef631f3789c199cce4774530a9d15e604e8f1c4195fc3a4220d2c5ddc06c46b1ad11616a62170ad380?inline=true)  

## Page Skip Logic

Page skip logic lets you send respondents to specific pages in the survey based on their responses or on variable values. Variables can take their values from sources such as URL parameters, Zoho CRM, Zoho Recruit, HubSpot, or Deluge scripts. You can use questions from the previous page of your survey to set a redirect, and add multiple conditions using And/Or. You can also group conditions to set the order of execution.  
**Pre-requisites:**  
[Configure the variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) based on the source to use them in question display logic.

### To add a page skip logic:

1. Click **Logic** in the top right corner of the page name ribbon.   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv8a7e69974ebd486c8cfe984b127c598c)  
2. Click **Page Skip Logic.**   
3. Click**Add Condition** to redirect your respondents to specific pages based on their response.
4. Select a question or variable in the *If* dropdown.  
5. Select an operand in the second dropdown.  
6. Choose an answer from the *Select an option* dropdown list.   
7. Select the related action for the answer selected in the s*kip to* dropdown list. You can send them to the [survey end page](https://help.zoho.com/portal/en/kb/survey/settings/survey-end-page/articles/survey-end-page)or[disqualification page](https://help.zoho.com/portal/en/kb/survey/settings/survey-disqualification-page/articles/survey-disqualification-page). If the conditions do not match, the default flow will be continued in the survey.  
8. Click **+** to add multiple conditions.   
   **Note** : Multiple conditions work in a pattern similar to this: (((((C1 and/or C2) and/or C3) and/or C4) and/or C5) and/or ...) where C1, C2, C3, ... are conditions.  
9. Select **And/Or** to connect multiple conditions.  
10. Select **Go to next page** in the default flow if you want your respondents to move to the next page after they're done with the current page.  
11. Select **Survey End Page** if you want to send them to the [end page of the survey](https://help.zoho.com/portal/en/kb/survey/settings/survey-end-page/articles/survey-end-page) instead of moving them to a specific page.  
12. Select **Disqualification Page** if you want to send them to a [survey disqualification page](https://help.zoho.com/portal/en/kb/survey/settings/survey-disqualification-page/articles/survey-disqualification-page).  
13. Click **Save**.  

<br />

<br />

### To edit the condition pattern:

1. After adding the answer display logic conditions, click **Edit** in the *Condition Pattern* section. The *Condition Pattern* section will appear only if you add more than two conditions.  
2. Edit the *condition IDs* (C1, C2, C3...) and *And/Or* , as required. You can also include variables as condition.  
3. Click **Apply** . Any changes made in the *Condition Pattern* section get reflected in the *Page Skip Conditions* section, and vice versa.  
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5740d6ed42715a584ff7d6a1f84ecb8aaec869c4525f071a8a37d7e689124024001c452e58f55fd0b9752741cfe00be27f?inline=true)  

### To edit a page skip logic:

1. Click **Logic** in the top right corner of the page name ribbon.   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv873ffe03b1ac411db3428b771a208e10)  
2. Click **Page Skip Logic.**   
3. Hover over the page logic you want to edit and click the edit icon.  
4. Make the necessary changes, then click **Save** .  
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576fa0e774cf299ca648cf2c355fec0e2bc5b82b41ad00d83482a3f642553c928990c3a11b6bbb578a6cde030a665e338a?inline=true)  

### To delete a page skip logic:

1. Click **Logic** in the top right corner of the page name ribbon.   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcvf01127fcc7be4de8b4dcc8a8668130d8)  
2. Click **Page Skip Logic.**   
3. Hover over the page logic you want to delete and click the delete icon.  
> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577d1f9e320ae7b0786c2ba32a26d675eec9af7887c4feb93089d2e9a921f95668d06bdd9a8744717fde9de9a1a5a6cbfd?inline=true)  

## Disqualification Logic

You can set survey disqualification logic to identify respondents who fit your specific criteria, based on their responses or on variable values. Variables can take their values from sources such as URL parameters, Zoho CRM, Zoho Recruit, HubSpot, or Deluge scripts. For example, if you want to find out people who smoke and would need help addressing it, ask a question to find out if they or anyone close to them smoke. You can set a survey disqualification logic to those who say No and redirect them to a [survey disqualification end page](https://help.zoho.com/portal/en/kb/survey/settings/survey-disqualification-page/articles/survey-disqualification-page). Only those who say Yes to the first question would be qualified to answer the follow up questions on smoking habits. You can also filter your [reports](https://help.zoho.com/portal/en/kb/survey/reports) and choose to view only qualifying responses.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b5757d92e34fcf5a692e9813de8ce5a4d7c79b0ecc823b162fe928247fee8752ac951a8e6767f9a6ebc07a2aeb0a9488212?inline=true)  

## Piping

You can personalize your survey with the piping feature. Piping customizes questions based on variables you've added to previous questions and helps respondents feel more comfortable answering your survey. There are two ways to do this.   

1. **From external sources:** Fetch details such as the respondent's name or email address into your questions using variables. The values can come from URL parameters, Zoho CRM, Zoho Recruit, HubSpot, or a Deluge script.  
2. **From previous answers:** Reuse a respondent's answers to earlier questions in your survey.  

**Pre-requisites**   
[Configure the variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) based on the source to use them to insert a variable. No prerequisites required for inserting previous responses as answers.  

### How does piping work?

1. In the survey builder, click the question you want to edit and choose from the following options:   
2. Assume that you want to add the name of the respondent in a greeting by taking details from any of the external sources like URL parameters, Zoho CRM, Zoho Recruit, HubSpot or a Deluge Script. You can perform the following steps.  
   1.

      ### **Insert values from external sources as variables**

      1. Click a question to make edits.   
      2. Edit the text in the question box.   
      3. Keep the cursor next to the text and click **Insert Variable** .   
      4. Select a variable from the list. The variables are grouped by source and displayed in the question box. For example, let's change it to a '*name'* you want to prepopulate.   
      5. Copy the survey link and paste it into another browser tab.   
      6. Add the additional parameter *?name=\<the name you want to prepopulate\>* to the end of the URL. In the example that follows, the additional parameter used in the URL is *?name=Dorothy.* Now when the recipient follows the link, they will see their name in the greeting.  
         ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57eb18df6759fe90ca294e2c0d4aded1e59dbc8ba73e5c58c3c3c42fe287dc338160fe807c08c7518cd264d701972089df?inline=true)
   2.

      ### Insert previous responses as variables

> > You can pipe in responses from previous questions and customize follow-up questions. For example, if you want to ask your respondents where they hail from, you can first ask them to select their country, and later ask them to choose a state based on the answer they gave to the previous question.   
> >
> > 1. Create a dropdown question in your survey, with a list of countries for your respondents to choose from.  
> > 2. Add subsequent questions with the list of states for each of those countries.
> > 3. Click one of those follow-up questions that ask for the respondents' state.   
> > 4. Keep the cursor next to the text and click **Insert Variable** .   
> > 5. Click the question whose answer you want to use. The variable will be displayed in the question box.  
> > 6. Follow the "insert variable" procedure for the rest of the State questions as well.  
> >    ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57c2be708cf95e5e25f0b595ffbb868c463fb2e3b8bbddde0988e87836b8e8b2352a181dbd020b69443f576f67ae7bb777?inline=true)  
> >
> >    ```
> >
> >    ```

![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png)  
Note :  
If a variable used in the piping logic is not assigned a value, the corresponding question will not appear in the survey. To ensure all questions are displayed properly, verify that all piping variables are correctly defined and have assigned values.  

## Autofill

Autofill also allows you to prepopulate single-variable survey responses automatically before sending them to respondents. You can do this either using variables or an initial value. Variables pull values from a source and fill them into the matching survey fields. This helps reduce the number of time respondents take to answer your survey. For instance, if you are sending out this survey to an organization and you already know the names and roles of a few respondents, you can prepopulate the name and role fields.   
**Pre-requisites**   
[Configure the variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) based on the source to use them to autofill values.

### How does autofill work?

1. Click the question to make edits.   
2. Select **Prepopulate answer** . You can get the answer from an external source or give it an initial value:   
   1. To prepopulate a text box with an initial value, click the **Initial value** in the *Value from the* list and set the initial value of the question as desired. For example, if you prepopulate the Role question with a responder's role name, the survey will show the responder's role when it is loaded.   
      ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b571f0d560f477b75ce727a01b84e385182e9237f967549ffbcc01462b370205aa735892934edd73b2035541468b418654e?inline=true)  
   2. To use data from an external source,   
         1. Select the source module from the Value from dropdown list. Example Zoho CRM - Leads module, Zoho Recruit - Candidates, URL Parameters, or HubSpot-Contacts.  
         ![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8d20b071f961a400cfae1fc1ec279640595fa29ccc4f7358582d0b68a9083c930c2ee5dca6da5496d564f279005981ecbe?inline=true)
      2. Select the variable from the Value dropdown list.   

![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8d083513bab2868f06eec88efacfe7bc3e625ec9d5dc24bcc0efbfc0162089c1e02cf2b47775635d63cb70f02c80e8ff1b?inline=true)

1. Set the field as editable if required. Click **Save** .  

<!-- -->

   1. To prepopulate data for the row/field, select the required row or field under the question label and set the Initial Value or use variable values.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8de467bdc1735aeaf97486631b40da81caba4a51c94156959514e854e800a245f6ac9e19fe8f351deafd9966695c56b962?inline=true)  
2. To prepopulate the data from a specific row and column, select the required row and column labels and proceed to set the variable values or Initial Value.  

![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8da261a68f7bdf34aed52b85f9d55756798ea6164a3c9a055e07343854c6af0e73355e4504571948c356efabe4c3fd100d?inline=true)

