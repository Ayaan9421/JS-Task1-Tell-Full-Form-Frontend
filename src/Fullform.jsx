import { useState } from 'react'
import axios from 'axios'

function Fullform() {
        const [acronym, setAcronym] = useState('')
        const [fullForm, setFullForm] = useState('')
        const [currentAcronymData, setCurrentAcronymData] = useState(null)
        const [isShowButtonDisabled, setIsShowButtonDisabled] = useState(false)

        const getRandomAcronym = () => {
                console.log("Hittt");
                axios.get('https://js-task1-tell-full-form-backend.onrender.com/random-acronym').then(response => {
                        console.log(response);
                        setAcronym(response.data.acronym)
                        setCurrentAcronymData(response.data)
                        setFullForm('') // Clear previous full form

                        // Disable Show Full Form button for 3 seconds
                        setIsShowButtonDisabled(true)
                        setTimeout(() => {
                                setIsShowButtonDisabled(false)
                        }, 3000)
                }).catch(e => {
                        console.error('Error fetching acronym:', e)
                        setAcronym('Error loading acronym')
                });
        }

        const showFullForm = () => {
                if (currentAcronymData) {
                        setFullForm(currentAcronymData.fullform)
                }
        }

        return (
                <div className="app">
                        <div className="container">
                                <h1 className="title">Acronym Explorer</h1>

                                <button className="button" onClick={getRandomAcronym}>
                                        Get the acronym
                                </button>

                                <div className="display-box">
                                        {acronym}
                                </div>

                                <button
                                        className="button"
                                        onClick={showFullForm}
                                        disabled={isShowButtonDisabled}
                                >
                                        {isShowButtonDisabled ? 'Try Guessing it Yourself :)' : 'Show the full form'}
                                </button>

                                <div className="display-box">
                                        {fullForm}
                                </div>
                        </div>
                </div>
        )
}

export default Fullform;
