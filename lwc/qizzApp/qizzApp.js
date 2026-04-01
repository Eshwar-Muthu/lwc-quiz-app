import { LightningElement } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import CONFETTI from '@salesforce/resourceUrl/confetti';

export default class QizzApp extends LightningElement {

    Questions =[
        {
            Qno :"1",
            Question :"What does LWC stand for?",
            choices :{
                A :"Lightning Web Components",
                B :"Light Weight Components",
                C :"Lightning Widget Controller",
                D :"Lightning Web Container"

            } ,
            Answer :"A"
        },
        {
            Qno :"2",
            Question :"Which decorator is used to make a property reactive in LWC?",
            choices :{
                A :"@api",
                B :"@track",
                C :"@wire",
                D :"@ lightningElement"

            } ,
            Answer :"B"
        },
        {
            Qno :"3",
            Question :"Which tag is the root in every LWC HTML file?",
            choices :{
                A :"<div>",
                B :"<lightning-card>",
                C :"<template>",
                D :"<lwc:root>"

            } ,
            Answer :"C"
        },
        {
            Qno :"4",
            Question :"How do you bind data in LWC HTML?",
            choices :{
                A :" using curly braces {}",
                B :" using square brackets []",
                C :" using parentheses ()",
                D :" using angle brackets <>"

            } ,
            Answer :"A"
        },
        {
            Qno :"5",
            Question :"Which service is used to get Salesforce data in LWC?",
            choices :{
                A :" Apex",
                B :" Lightning Data Service",
                C :" REST API",
                D :" SOAP API"

            } ,
            Answer :"B"
        }
    ] // array of questions with choices and correct answer
    selected ={} // to store the selected answer for each question
    correctAnswers =0 // to store the count of correct answers
    isSubmitted = false 
    confettiInitialized = false;

    handleChange(event)
    {
            console.log( "the question is:" + event.target.name)
            console.log("the selected answer is:" + event.target.value)
            const {name,value} = event.target
            this.selected = {...this.selected,[name]:value}
            console.log("the selected object is:" + JSON.stringify(this.selected))

    }
    get isDisabled()
    {
        return ! (Object.keys(this.selected).length === this.Questions.length)
    }
    handleSubmit(event)
    {
        event.preventDefault()
        let correctcount =0 
        for(let i=0;i < this.Questions.length;i++)
        {
            let Question = this.Questions[i]
            let Qnumber = Question.Qno
            let correctAnswer = Question.Answer
            let selectedAnswer = this.selected[Qnumber]
            console.log("Qno:", Qnumber, "Correct:", correctAnswer, "Selected:", selectedAnswer)
            if(correctAnswer === selectedAnswer)
            {
                correctcount = correctcount + 1
            }
        }
        this.correctAnswers = correctcount
        console.log("the correct answers are:" + this.correctAnswers)
        this.isSubmitted = true

        if (this.correctAnswers === this.Questions.length)
        {
        this.showConfetti();
    }

    }
    handleReset()
    {   this.selected = {}
        this.correctAnswers = 0
        this.isSubmitted = false
    }
    get resultStyle()
    {
        return `slds-text-heading_large ${this.Questions.length === this.correctAnswers ? 'slds-text-color_success' : 'slds-text-color_error'}`
    }

    renderedCallback()
    {
        if (this.confettiInitialized)
        {
            return;
        }
        this.confettiInitialized = true;
        loadScript(this, CONFETTI)
        .then(() => {
                    console.log('Confetti library loaded');
                    })
                .catch(error => {
                    console.error('Error loading confetti', error);
                });
    }
    showConfetti() 
    {
    if (window.confetti) 
        {
            window.confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
        
            });
        }
    }

}