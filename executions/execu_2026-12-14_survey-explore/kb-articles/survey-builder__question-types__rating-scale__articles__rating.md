# Rating Scale

The Rating Scale question type lets you rate a set of possible choices using a rating scale. It is useful to determine the measure of an opinion, attitude, knowledge, or behavioural pattern.  
There are two types of rating scales:  

1. **[Likert Scale](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating#Likert_Scale)** - The Likert scale allows the respondent to give a rating on a scale from 0 to 10. This is ideal for questions that require a scale that shows two extreme ranges.  

<!-- -->

1. **[Weighted Choice](https://help.zoho.com/portal/en/kb/survey/question-types/rating/articles/rating#Weighted_Choice)** - The weighted choice allows the respondent to select single ratings for each of your answer choices. Each choice will have a label with a rating weightage assigned to it. This is also ideal for questions that require a scale that shows two extreme ranges.

For example, in a cafe customer feedback survey, while a Likert scale rating question works best to measure the quality of your beverages and meals, a weighted scale would be ideal to find out your customers' order of preferences based on the value they assigned to each choice.  

### Likert scale rating question sample:

### ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57514b8214e9f1a1a4c8fe6e67f9fb3d00c4a72970689d150eaa279ef1d5cc34460c3b4e0016666d9e748d33bf201f28cb?inline=true)

### Weighted choice rating scale question sample:

![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57b4aef13d666eadead3ba2614a039d76c178736de6735527d87d099864c2270c98c0e6afcaf74cf91b0f432a8b41b8922?inline=true)  

### To add a rating scale question in your survey:

1. Click **Rating Scale** in the question types listed on the left pane. You can also drag and drop the question type to the builder. Also, you can change the question type by clicking the dropdown next to the question type in the question editor. However, the choices for change are related to the question type you have selected. For example, if you selected a rating scale question type, you can only change it to its variants available in the list. You can select an option from the dropdown.  
2. In the *Question* box, type your question.   
   1. If you want to mark the question mandatory, select the *Make this question mandatory* checkbox.   
   2. If you want to make changes to the default *Error message* text that displays, edit the content in the text box.   
   3. If you want to pipe in custom variables or variables from previous questions and customize the follow-up questions, click the arrow next to *Insert Variable* right above the *Question* box and select the variable you want to use from the list. Read more on [Piping](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Piping).   
3. In the *Answer* section, in the *Type* dropdown, select the scale you want to use.   
   1. If you click the **Likert scale** :   
      1. In the *Representation* dropdown, select **Numbers,** **Smileys or Custom Images** .  
         1. If you select **Smileys** , click the smiley to choose a colour scheme. You can either use a standard colour theme or change the colour of the smileys by choosing a colour from the palette.   
         2. If you select **Custom Images** , click the type of representation you want from the **Custom Set** or **Range Set.**   
            1. Custom Set:   
               1. Click \<upload\> and select the representation image of your choice.  
               2. Click **Confirm**.
            2. Range Set:   
               1. Type the representation values in the corresponding text boxes.  
               2. Click \<upload\> and select the image of your choice.  
               3. Click \<+\> to add a new representation range and click \<x\> to remove an existing representation range.  
               4. Click **Confirm** .  

                  |-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
                  | **Note**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
                  | |-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------| | 1. Valid numeric values should be given for all range sets, falling within the scale range and covering it entirely. 1. Range sets must not overlap and they should be in an ascending order based on their 'start' value which in turn should be less than or equal to the 'end' value | |

      2. In the *Scale* dropdown, select the lowest and the highest ranges.  
      3. In the *Labels* field, name the lowest and the highest ranges. This is not a mandatory field.   
   2. If you click **Weighted choice** :   
      1. In the *Representation* dropdown, select **Numbers,** **Smileys or Custom Images** .  
         1. If you select Smileys, click the smiley to choose a colour scheme. You can either use a standard colour theme or change the colour of the smileys by choosing a colour from the palette.  
         2. If you select **Custom Images** ,
            1. Click \<upload\> and select the representation image of your choice.  
            2. Click **Confirm** .  
      2. In the weighted choice text boxes, type the choices that you want to use. You can also insert predefined choices here. Click **Predefined Choices** and select the choice you want to use in the survey.   
         ![Create online surveys](https://www.zohowebstatic.com/sites/default/files/Q-23-survey2x.jpg)  
      3. In the *Weight* boxes, assign numbers.   
      4. To add more choices, click **+** .   
      5. To delete a row, click **X** .   
4. Select **Add 'Not applicable' option** , if required. When a respondent chooses this option it will be excluded while calculating the data statistics for that particular question. For example, it will not be taken into consideration while calculating the mean, frequency, standard deviation etc.  
5. Select the appropriate option in the *Choice display format* to set the display format for your answer choices.  
6. To learn what else you can do with the question, click **Advanced options** . You can perform the following actions:   
   1. Select *Flip order of ratings for each respondent* to show the ratings in the opposite order for each respondent.  
   2. To add a comments box, select *Add 'Comments'* field. If you want to change the name of the field, in the *Comments field label* box, type in the new field name.  
   3. If you selected Weighted choice, select *Show weightage* to display the value assigned to each choice*.*   
   4. The [autofill or prepopulate answer](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Autofill) feature allows you to prepopulate single-variable survey responses automatically before sending it to respondents. To prepopulate answers for a known respondent, select **Prepopulate answer** .   
      ![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b574add0159157dee51b5ab380560a0a4b6b2e2f4055aa7d0513f902591d67dd03de28560b598b3757280da353e0ecbfa58?inline=true)  
      In addition, disable the **Editable checkbox**to restrict the responders from editing the pre-populated answer you have configured.
   5. **Question hint** is used to add hints to your question and help your respondents get a clear idea of what your questions are all about. This feature is optional and is available only for certain types of questions.   
      ![Add survey question hint](https://www.zohowebstatic.com/sites/default/files/survey/question-hint-new-survey2x.png)  
7. Switch to the *[Display Logic](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Display_Logic)* and [*Answer Display Logic*](https://help.zoho.com/portal/en/kb/survey/survey-builder/skip-logic/articles/skip-logic#Answer_Display_Logic) tabs to add a logic condition to the question and answer choices respectively.  
8. Click **Save** .   
9. To discard the changes, click **Cancel** .  

## Likert Scale

The Likert scale allows the respondent to give a rating on a scale from 0 to 10. It is ideal for questions that require a scale that shows two extreme ranges.   
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b577600c34b7698a8ef1ef40708503691429f8a01b503de1c2995a9e134994d8ca4fcb3f861a2e0556c2314fc5040eb737b?inline=true)  

### To add a Likert scale to your question:

1. Click **Rating Scale** in the question types listed on the left pane.   
2. In the *Answer* section, in the *Type* dropdown, select**the Likert scale** .   
3. In the *Representation* dropdown, select **Numbers** or **Smileys** .  
   1. If you select Smileys, click the smiley to choose a colour scheme. You can either use a standard colour theme or change the colour of the smileys by choosing a colour from the palette.
4. In the *Scale* dropdown, select the lowest and the highest ranges.   
5. In the *Labels* field, name the lowest and the highest ranges. This is not a mandatory field.   
6. Select **Add 'Not applicable' option** , if required.  
7. Click **Save** .   
   ![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv0f9ba2e90c02490fa480a2167e25400c)   

## Weighted Choice

The weighted choice question type allows respondents to select a rating from a range of answer choices. Each choice has a label and a rating weightage assigned to it, so participants can choose an answer between two extreme options. The weightage assigned to responses makes it easier to analyze reports on average ratings using horizontal and vertical bars. Answer choices can take the form of numbers or smiley faces.  
![](https://help.zoho.com/galleryDocuments/edbsnee9ab807a7b25b4e8f807e302b324b57e02e7f85e48c7f250d1690dea809a9fcbad3aeb470fa28487557fa69b7c144e028cf8c5debbb2aff1f7bd178f7786b8c?inline=true)  

### To add a weighted choice scale to your question:

1. Select **Rating Scale** from the list of question types on the left pane.  
2. In the *++Answer++* section, from the **Type** dropdown, select **Weighted Choice**.  
3. From the **Representation** dropdown, select one of the two options:  
   1. Numbers:  
      1. In the label text boxes, type the choices you want to make available to respondents. You can also insert predefined choices based on your survey questions. To do this, click **Predefined Choices** and select the choice you want to present on the survey.  
      2. In the **Weight** boxes, assign numbers.  
      3. To add more choices, click **+**.   
      4. To delete a row, click **X**.  
      5. Select **Add 'Not applicable'** Option, if needed.  
      6. Click **Vertical** or **Horizontal** to select the choice display format.  
   2. Smileys:  
      1. Choose smileys from the available standard and custom smiley themes. When you choose a custom smiley theme, click on the \<color picker\> to choose a color.   
      2. In the label text boxes, type the choices you want to use. You can also insert predefined choices based on the survey questions. To do this, click **Predefined Choices** and select the choice you want to present on the survey.  
      3. In the **Weight** boxes, assign numbers.  
      4. To add more choices, click **+** .   

         |-------------------------------------------------------|
         | **Note**                                              |
         | Users cannot have more than 11 smiley answer choices. |

      5. To delete a row, click **X**.  
      6. Select **Add 'Not applicable'**Option, if needed.   
      7. Click **Vertical** or **Horizontal** to select the choice display format.  
4. Click **Save**.  
![](https://desk.zoho.in/DocsDisplay?zgId=60041003425&mode=inline&blockId=9crcv3023df26fa1f47a69784d87e0e8f84e7)

