# Survey Disqualification Page

The Survey Disqualification page helps to show a customized message to the respondents who have been disqualified from answering your survey.  
On the Survey Disqualification page, based on your requirement, you can:  

1. Configure a Disqualification page logic  
2. Show a merged document  
3. Create a custom message  
4. Redirect to a new page  

## To configure the Survey Disqualification page logic

1. Navigate to **Survey Disqualification Page\>Settings\>Survey**.
2. Click **Add Logic** in the End Page Logic section.   
   ![](https://desk.zoho.in/galleryDocuments/edbsnbac4e7696928083b08446e23265890da0cb2122bec8601fd4bcb65e6ced5345178349b7c693a00bcd0022d03773d50735660af0ed4398057999180d38f6cb894?inline=true)  
3. Select one of the following from the **Subject dropdown** list.   
   1. **Variables** - Select [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to include in your condition. Variables are group by source.  
![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8d7649bdb70de76e2de7c1d77cf2bbe6297435e027191a8705931c982e7c744f3ff92b6e5ede6bc89d2fa8bbe8abf26703?inline=true)
   1. **Questions** - Select the survey question   
   2. **Scores** - Select overall scores, page scores or question scores.  
   3. **Custom** **Script** - Select custom JavaScript or Deluge Script.  
   4. Others - other fields like collectors.
4. Set a condition:  
   1. Equal to   
   2. Not equal to   
   3. Contains   
   4. Doesn't contain  
   5. Starts with   
   6. Ends with   
   7. Answered  
   8. Not answered  
      If you select anything that has a**numerical value**in the If section, choose from the following conditions:
   9. Equal to   
   10. Not equal to   
   11. Less than   
   12. Greater than   
   13. In between   
   14. Answered  
   15. Not Answered
5. In the Operand box provided, type in or choose the answer you're looking for.  
6. Click **+** to add multiple conditions.  
   **Note** :  
   Multiple conditions work in a pattern similar to this: (((((C1 and/or C2) and/or C3) and/or C4) and/or C5) and/or ...) where C1, C2, C3, ... are conditions.
7. Click **X** to remove conditions.  
8. Click And/Or to connect multiple conditions.  
9. Click the**Trash Can** icon to delete logic conditions  
10. In the **Then** list, select what you want your respondents to see after submitting their response:  
    1. **Show a merged document:** Attach a merged document to the respondent.  
    2. **Custom Message:** Show respondents a customised message instead of the usual Thank You page. Type the message in the text box that appears. You can also use [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables)[](https://help.zoho.com/portal/en/kb/survey/settings/variables)to the message.   

![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e50769218132e458c2613bed93094679459b150a9246bf11434ec2809af4b8c6e5f2e501f07a648fc875ab5574b20999d333e04?inline=true)  

1. **Redirect to a new page** : Send respondents to a different page. Type in the URL of the page in the space provided. You can also add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the redirect URL and add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) as dynamic parameters in the survey response. To do so:
* **Add variables to the redirect URL:** Click the **Insert Variable** icon(![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca2833ee02594d8c153f8adc643e78924e6819da41b7853b0e1dfc6191df54220167eec59689ae32948a2034af22da5c5af?inline=true)) to include the required variables in the URL to redirect the respondent to new page.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692848e52e0b4a8a0b1307731b37dc37f404666d7feb57473c8fa0c3844ec44d121241520d387acb2c440f1f2ce93aaa360?inline=true)  
   * **Add variables in dynamic parameters:**
     * Click **Add Parameter** in the *Dynamic Parameters* section.   
     * Enter the parameter name. For example, you can pass a parameter in the survey URL shared with your respondent. If you want the data passed on to the survey URL to be shown under the redirect URL, you can add it directly as a parameter name here.  
* Assign a parameter value. To add a direct value as a parameter value, select the **Direct value** from the list and type in the corresponding value. To [add a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) as parameter value, select the parameter from the required source.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692a5fa534b54c23539dee31d55ec53fe4bf09119b38c0ce33d2d707a55160c10d4a051e7596b3e55c9e5c2bd54a8bbded6?inline=true)
   * Click **+** to add more parameters.  
   * Click **X** to delete a parameter.  

## To show a merged document

If you wish to show a document, say for example in a market research survey you can provide an Acknowledgement letter to educate disqualified respondents on other offerings and appreciate their efforts in attending the survey.  
![](https://desk.zoho.in/galleryDocuments/edbsnbac4e7696928083b08446e23265890daac2588b4d2e968b75a9bbafbda1c387a82c83da6d59d57dd574ab38b3bef3d63c8f3aa9e850a646633ec8c6e4fc59177?inline=true)  

1. Select the **Show a merged document** option.  
2. From the drop-down choose the required document.  
3. Click**Save** .  

## To show the respondents a customised message

Instead of the usual Thank You page, you can go a step ahead and share a custom message for your respondents. You can also insert a variable to the survey close message.  
![](https://desk.zoho.in/galleryDocuments/edbsnbac4e7696928083b08446e23265890da71c494ace9794ea8409f99b2d362fa4579f20765b4efecba78c54b12eb39720515e3edbb14387f76c5776352ee7656c7?inline=true)  

1. Type the custom message you wish to show the respondents in the advanced text editor.  
2. Click on the **Insert variable** option on the top right of the text editor to add response variables to your custom message. You can also use [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the message.   
3. Click **Save** and your custom message will be saved.  

## To re-direct your respondents to a new page:

If you want to redirect your respondents to a new page after submitting their response, select Redirect to a new page.  
![](https://desk.zoho.in/galleryDocuments/edbsnbac4e7696928083b08446e23265890daf1a89c5d042b46c88b6527dfb3ec8ea841bacf86f705267ca14c1983c48f6c178b171412b536e1bb2fdf94bc9b76a2ca?inline=true)  

1. Copy/paste in the URL of the page in the space provided. You can also add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the redirect URL and add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) as dynamic parameters in the survey response. To do so:
* **Add variables to the redirect URL:** Click the **Insert Variable** icon(![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca2833ee02594d8c153f8adc643e78924e6819da41b7853b0e1dfc6191df54220167eec59689ae32948a2034af22da5c5af?inline=true)) to include the required variables in the URL to redirect the respondent to new page.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692dd1207f41b32d9fdfecebecd2945da9595f2c718ca4fdcaa4159e81c221c83081e442954a904b9144d48435e68f7e935?inline=true)  
   * **Add variables in dynamic parameters:**
     * Click **Add Parameter** in the *Dynamic Parameters* section.   
     * Enter the parameter name. For example, you can pass a parameter in the survey URL shared with your respondent. If you want the data passed on to the survey URL to be shown under the redirect URL, you can add it directly as a parameter name here.  
* Assign a parameter value. To add a direct value as a parameter value, select the **Direct value** from the list and type in the corresponding value. To [add a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) as parameter value, select the parameter from the required source.  
![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076924c5bf02286fd2aeb2f2968dd16bc44a278fc74c06f0802b5102755ee80d7aa31fc0441ae69e508fb7ab7df194717a5bb?inline=true)
   * Click **+** to add more parameters.  
   * Click **X** to delete a parameter.

