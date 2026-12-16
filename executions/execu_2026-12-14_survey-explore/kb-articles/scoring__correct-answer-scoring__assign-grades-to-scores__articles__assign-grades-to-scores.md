# Assign Grades to Scores

### Overview

Convert raw scores into meaningful grades using a custom grading scale. Define the number of grades, set a score range for each, and give each range a label, such as "Pass" and "Fail," or "A," "B," and "C." Each respondent's grade is assigned automatically based on their total score.  

### How to assign grades to scores

1. Select the required survey and go to **Builder \> Settings \> Scoring \> Configure** .

2. Select **Correct Answer Scoring** , [add the questions](https://help.zoho.com/portal/en/kb/survey/scoring/correct-answer-scoring/select-questions-for-correct-answer-scoring/articles/select-questions-for-correct-answer-scoring) for scoring, and assign scores. The **Total Score** is displayed below the selected questions.  

3. Go to the **Grading Scale** section.

![](https://desk.zoho.in/galleryDocuments/edbsn584ea6ac043edaa8f4c56b193c9ab82d22884a983d881f8f0de3bc599a034fac363e1386836f874f2d115aae001b52018b02e3e0be572ab1c6a65278a32aae83?inline=true)

4. In the **Number of Grades** field, enter the number of grades you need, or increase or decrease it using the stepper. By default, the number of grades is 2.

5. Set the **Score Range (%)** for each grade:

* Enter the upper limit of each range in the **to** field. The starting value of the next range is filled in automatically as one more than that limit. For example, if Grade 1 ends at 9, Grade 2 starts at 10.

* The first range always starts at 0, and the last range always ends at 100. These values cannot be edited.

* Ranges don't need to be the same size. Example: Grade B is assigned to percentages between 10 and 19 that implies 10 percentage points, but Grade C is assigned to percentages between 20 to 40 that implies 21 percentage points.

6. Enter a name for each range in the **Grade Label** field. This field is mandatory. You can reuse the same label across ranges, for example, "Pass" for both 50-79% and 80-100%.

7. Click **Save** .

**Example:** For a two-grade scale, set Grade 1 to 0-49% and label it "Fail," then set Grade 2 to 50-100% and label it "Pass." A respondent who scores 4 out of a Total Score of 6 (67%) is graded "Pass."  
![Notes](https://static.zohocdn.com/zoho-desk-editor/static/images/file.png/)  
Note:   

1. Score ranges are calculated as a percentage of the Total Score. If you add, remove, or re-score questions, the Total Score changes, but the percentage ranges stay the same.  
2. A maximum of 10 grades can be assigned.  
3. Decimal scores are not allowed.  
4. Existing responses are re-graded when the grading scale changes.

