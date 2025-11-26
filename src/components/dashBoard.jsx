import { useEffect, useState } from 'react'
import './general.css'


const allQuestions = [
  {
    question: "What is 2 + 3?",
    options: [
      { answer: 5, isCorrect: true },
      { answer: 9, isCorrect: false },
      { answer: 4, isCorrect: false },
      { answer: 6, isCorrect: false } 
    ]
  },
  {
    question: "What is the capital of France?",
    options: [
      { answer: "Paris", isCorrect: true },
      { answer: "London", isCorrect: false },
      { answer: "Rome", isCorrect: false },
      { answer: "Berlin", isCorrect: false }
    ]
  }
];


export default function DashBoard(){
    const [currentQuestion, setCurrentQuestion] = useState(1)
    const [answers, setAnswers] = useState({})
    const [timeLeft, setTimeLeft] = useState(3600)


  useEffect(() =>{
    if(timeLeft > 0) return;
    const timer = setInterval(() => setTimeLeft(timeLeft - 1), 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  const handleOptionSelected = (option) => {
    setAnswers({...answers, [allQuestions[currentQuestion].question]: option})
   
    
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(answers);
    
  }
    const nextQuestion = () => {
        if (currentQuestion < allQuestions.length - 1){
            setCurrentQuestion(prev => prev + 1)
        }
    }

    const prevQuestion = () => {
         if (currentQuestion > 0){
            setCurrentQuestion(prev => prev - 1)
        }
    }
    return(
        <>       
         <div className="main">
          <b>NOTE: Do not click submit until you have attempted all the questions</b>
            <div className="question">
              <strong>
                <span>Question:{currentQuestion}<br/>
                {allQuestions[currentQuestion].question}</span>
                </strong>
                </div>
            {allQuestions[currentQuestion].options.map((opt, index) => ( 
           <span className='ql'>
           <input className='radiobtn' type='radio' name={`q${allQuestions[currentQuestion].question}`}
            value={opt}
            checked={answers[allQuestions[currentQuestion].question] === opt}
            onChange={() => handleOptionSelected(opt)}
            />
              {opt.answer}
            </span>
            )
            )}
            <div style={{
              width:'80%',
              display:'flex',
              flexDirection:'row',
              justifyContent:'space-between'

            }}>
 
 <button onClick={prevQuestion}>Previos</button> <button onClick={nextQuestion}>Next</button>
    </div>
        </div>
           <button onClick={handleSubmit}>Submit</button>
        </>

    )
}