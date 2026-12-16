# Survey End Page

The survey end page, or thank you page, is where respondents land after submitting their responses. You can use multiple logic conditions, including conditions based on variables from sources such as URL parameters, Zoho CRM, Zoho Recruit, HubSpot, and Deluge Script to send respondents to different pages based on their responses. For example, set a scoring logic to customize the end page of a survey based on each respondent's score on each page. You can also display the survey [scores on custom end pages](https://help.zoho.com/portal/en/kb/survey/survey-builder/advanced-options/scoring/articles/scoring). The customized survey end page will also be applied to your [offline surveys](https://help.zoho.com/portal/en/kb/survey/launch/offline-survey/articles/offline-surveys).  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a441a7b9b7d4593598f928f8b593e07d6eb73ae13115f8e150119ca9cffa7777b6aa110094187e59c50e901106edaeaa?inline=true)  

### To add logic for your survey end page:

1. Click **Survey End Page** in the Settings tab.   
2. Click Add Logicin the End Page Logic section.   
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57cee248afa8ee830b2a4c769045e83daa3758556b6793335e8dade06e7e98518d1fb8430d60758cd10ebf3767e59aeed7?inline=true)  
3. Select a one of the following from the **Subject dropdown** list.   
   1. **Variables** - Select [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to include in your condition. Variables are group by source.  

![](https://desk.zoho.in/galleryDocuments/edbsnaedd023e8adc5e32839ad3acad95be8d7649bdb70de76e2de7c1d77cf2bbe6297435e027191a8705931c982e7c744f3ff92b6e5ede6bc89d2fa8bbe8abf26703?inline=true)

1. **Questions** - Select the survey question   
2. **Scores** - Select overall scores, page scores or question scores.  
3. **Custom** **Script** - Select custom JavaScript or Deluge Script.  
4. Others - other fields like collectors.  
1. Set a condition:  
> * Equal to   
> * Not equal to   
> * Contains   
> * Doesn't contain
> * Starts with   
> * Ends with   
> * Answered  
> * Not answered
>
> If you select anything that has a**numerical value** in the If section, choose from the following conditions:   
>
> * Equal to   
> * Not equal to   
> * Less than   
> * Greater than   
> * In between   
> * Answered  
> * Not answered

1. In the Operand box provided, type in or choose the answer you're looking for.  

1. Click + to add multiple conditions.

|---|
|   |

> ![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
> Note  
> Multiple conditions work in a pattern similar to this: (((((C1 and/or C2) and/or C3) and/or C4) and/or C5) and/or ...) where C1, C2, C3, ... are conditions.

1. Click X to remove conditions.  

1. Click And/Or to connect multiple conditions.  
2. Click ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/settings-10-survey2x.png) to delete a logic condition.   
3. In the Then list, select what you want your respondents to see after submitting their response:   

> > * **Zoho Survey's Thank You page** : Send respondents Zoho Survey's default Thank You page.   
> > * **Show summary of responses** : Send your respondents to the Reports page, where they can see all the responses in a report format.   
> > * **Show the submitted response** : Show respondents all of the responses they've submitted.   
> > * **Custom message** : Show respondents a customized message instead of the usual Thank You page. Type the message in the text box that appears. You can also use [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the survey close message.
> >
> > ![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca29a20c6c1f7b4f876eaf8de0496c83f26928c87d1bb60a3b865f25869d2544d63bd59a2f89fe85b06537dc7cfab6bc890?inline=true)
> >
> > * **Redirect to a new page** : Send respondents to a different page after they submit their responses. Type in the URL of the page in the space provided. You can also add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the redirect URL and add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) as dynamic parameters in the survey response. To do so:   
> >   * **Add variables to the redirect URL:** Click the **Insert Variable** icon(![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca2833ee02594d8c153f8adc643e78924e6819da41b7853b0e1dfc6191df54220167eec59689ae32948a2034af22da5c5af?inline=true)) to include the required variables in the URL to redirect the respondent to new page.
> >
> > ![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076922b7e48ee5326fc89e7476cfc0e8e9cc153478e93e7a2c1b8241f38e6a033d46afbc1bc2f7ed30ad90a906c6cd01d880d?inline=true)  
> >
> > * **Add variables in dynamic parameters:**
> >   * Click **Add Parameter** in the *Dynamic Parameters* section.   
> >   * Enter the parameter name. For example, you can pass a parameter in the survey URL shared with your respondent. If you want the data passed on to the survey URL to be shown under the redirect URL, you can add it directly as a parameter name here.   
> >   * Assign a parameter value. To add a direct value as a parameter value, select the **Direct value** from the list and type in the corresponding value. To [add a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables) as parameter value, select the parameter from the required source.
> >
> > ![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692056eac70c2d735dfbbab510462d48fea42213dcedf5c3dcb8353046c9aafffb17b7c1702255a882530c13ef0d74f5d08?inline=true)
> >
> > * Click **+** to add more parameters.  
> > * Click **X** to delete a parameter.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57d0214dd85163b9fec7b669e40e32e0f5a8a1e212af57e10b4fc6d76bcd2023c456644aa9b5066f73b2f89a8b0e428d9c?inline=true)  

### To change your survey's default end page:

1. Click Survey End Page in the *Settings* tab.   
2. In the Default end page section, select what you want your respondents to see after submitting their response:   
   1. **Zoho Survey's Thank You page** : Send respondents Zoho Survey's default Thank You page.   
   2. **Show summary of responses** : Send your respondents to the Reports page, where they can see all the responses in a report format.   
   3. **Show the submitted response** : Show respondents all of the responses they've submitted.   
   4. **Custom message:** Show respondents a customized message instead of the usual Thank You page. Type the message in the text box that appears. You can also use [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the survey close message.  
   ![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca29a20c6c1f7b4f876eaf8de0496c83f26928c87d1bb60a3b865f25869d2544d63bd59a2f89fe85b06537dc7cfab6bc890?inline=true)
   5. **Redirect to a new page** : Send respondents to a different page after they submit their responses. Type in the URL of the page in the space provided. You can also add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) to the redirect URL and add [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) as dynamic parameters in the survey response. To do so:
   * **Add variables to the redirect URL:** Click the **Insert Variable** icon(![](https://desk.zoho.in/galleryDocuments/edbsnf32dc490bef6e67ae8647908a6c36ca2833ee02594d8c153f8adc643e78924e6819da41b7853b0e1dfc6191df54220167eec59689ae32948a2034af22da5c5af?inline=true)) to include the required variables in the URL to redirect the respondent to new page.  
   ![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e5076922b7e48ee5326fc89e7476cfc0e8e9cc153478e93e7a2c1b8241f38e6a033d46afbc1bc2f7ed30ad90a906c6cd01d880d?inline=true)  
      * **Add variables in dynamic parameters:**
        * Click **Add Parameter** in the *Dynamic Parameters* section.   
        * Enter the parameter name. For example, you can pass a parameter in the survey URL shared with your respondent. If you want the data passed on to the survey URL to be shown under the redirect URL, you can add it directly as a parameter name here.  
   * Assign a parameter value. To add a direct value as a parameter value, select the **Direct value** from the list and type in the corresponding value. To [add a variable](https://help.zoho.com/portal/en/kb/survey/settings/variables)as parameter value, select the parameter from the required source.  
   ![](https://desk.zoho.in/galleryDocuments/edbsn8deca9a711c3d862f522bd3c8e507692056eac70c2d735dfbbab510462d48fea42213dcedf5c3dcb8353046c9aafffb17b7c1702255a882530c13ef0d74f5d08?inline=true)
      * Click **+** to add more parameters.  
      * Click **X** to delete a parameter.  
        ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57d0214dd85163b9fec7b669e40e32e0f5a8a1e212af57e10b4fc6d76bcd2023c456644aa9b5066f73b2f89a8b0e428d9c?inline=true)
   6.   

### To edit the condition pattern:

1. After adding logic conditions, click **Edit** in the *Condition Pattern* section. The *Condition Pattern* section will appear only if you add more than two conditions.  
2. Edit the condition IDs (C1, C2, C3...) and And/Or, as required. You can also include [configured variables](https://help.zoho.com/portal/en/kb/survey/settings/variables) in your condition.  
3. Click **Apply** . Any changes made in the *Condition Pattern* section get reflected in the *End page logic* section, and vice versa.  

> ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574e79fd3fac70fc08503fef11429f120ead5521de79db36c4558c1a8bdaa051b5b352233bb354a6b96489c8ca38b2c99b?inline=true)  

### To show the survey scores on the end page:

1. Select the **Custom message** from the *Then* list when setting up a termination logic option message.   
2. Edit the text and click **Insert Variable** .   
3. Select the appropriate variable from the *Score* section:   
   ![Show survey scores on end page](https://www.zohowebstatic.com/sites/default/files/settings-11-survey2x.jpg)  
4. Click **Respondent's score (percentage)** to send the percentage of the total score.   
5. Click **Respondent's score (value)** to send only the user's score.   
6. Click **Survey total score** to send the total score.   
7. Click**Page\> Respondent's score (percentage)** to send the percentage of the total score on a particular page.   
8. Click **Page\> Respondent's score (value)** to send only the user's score on a particular page.   
9. Click **Page total score**to send the total score for a particular page.  
**To add response URL in custom message of your Survey's end page**

<br />

The response URL variable is exclusive to the Survey End Page, Survey Over Quota Page, Survey Disqualification Page, and Response Editing Restriction Page.

1. Go to the **Settings** section.

<!-- -->

2. Click on the required page and select **Custom message** .

<!-- -->

3. Click**Insert Variable** .

<!-- -->

4. Click**Response URL** .

<!-- -->

5. Enter the Response URL text and click **Save** .  
   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57a44907232a76d3efb0dd71bd48c92d724224597866051e5e22f5a331d0527df400efe2ab435059698714ed3928635bcd?inline=true)

<!-- -->

6. Click on the inserted Response URL.

<!-- -->

1. Click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57690b35e4aa72a9a01f4445a1f403382c41eaf841603663a4ce86e22927d9ca4155af5aff3089a78f9dab85716d7b4156?inline=true)to edit the variable.

<!-- -->

1. Make the necessary changes and click **Update** .

<!-- -->

2. Click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b570a6478e25b3eb6d9cf429d6b0c2ada7d161ed6228421328b5cab627840a2f5343749c358d03d21afbb4dea1bf45bc12c?inline=true) to delete the variable.

<br />

**To add a Merged Document in custom message section of your survey's end page**

The Merged Document variables are exclusive to the Survey End Page, Survey Over Quota Page, Survey Disqualification Page, and Response Editing Restriction Page.

1. Go to the **Settings** section.

<!-- -->

2. Click on the required page and select **Custom message.**

<!-- -->

3. Click**Insert Variable** .

<!-- -->

4. Click on the required merged document under **Merged Documents.**

<!-- -->

5. Enter the Document Merge Variable text and click **Save** .  

   ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b579228481ec64aaec2450cc56059024e8a03bbd48428ca78498b3a104411965824ff517dd8436239d3588a6b7d222844e6?inline=true)
   6. Click on the inserted Document Merge Variable.

   <!-- -->

   1. Click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b570b9bb4a7e81821e1ca034bc383e00d59d68148a667609bdbc9fa691c7bdafc0954d8349cd935aa6f9466e62e2fa1855f?inline=true)to edit the variable.  

   <!-- -->

   1. Make the necessary changes and click **Update** .

   <!-- -->

   2. Click ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b576675a98f0686365a7ea8f4fa453bf215aa2e0c7671a926642ee8c249a9d9a1342495982fd071668480ca1ab57c74fe46?inline=true) to delete the variable.

<br />

<br />

