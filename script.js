

function scrollToAnalysis() {

    document
        .getElementById("analysis")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function scrollToFeatures() {

    document
        .getElementById("features")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================================================
   MULTI CARD SYSTEM
========================================================= */

let currentStep = 1;


function nextStep(step) {

    const currentCard =
        document.getElementById("step" + step);

    const inputs =
        currentCard.querySelectorAll(
            "input, select"
        );


    /* Validate current card */

    for (const input of inputs) {

        if (!input.checkValidity()) {

            input.reportValidity();

            return;
        }
    }


    /* Hide current card */

    currentCard.classList.remove(
        "active-step"
    );


    /* Show next card */

    const nextCard =
        document.getElementById(
            "step" + (step + 1)
        );

    if (nextCard) {

        nextCard.classList.add(
            "active-step"
        );

        currentStep = step + 1;

        updateProgress();

    }

}


function previousStep(step) {

    const currentCard =
        document.getElementById(
            "step" + step
        );

    const previousCard =
        document.getElementById(
            "step" + (step - 1)
        );


    if (!previousCard) {
        return;
    }


    currentCard.classList.remove(
        "active-step"
    );


    previousCard.classList.add(
        "active-step"
    );


    currentStep = step - 1;

    updateProgress();

}


/* =========================================================
   PROGRESS INDICATOR
========================================================= */

function updateProgress() {

    const steps =
        document.querySelectorAll(
            ".step"
        );


    steps.forEach((step, index) => {

        const stepNumber = index + 1;


        if (stepNumber <= currentStep) {

            step.classList.add(
                "active"
            );

        } else {

            step.classList.remove(
                "active"
            );

        }

    });

}


/* =========================================================
   BACKEND FORM SUBMISSION
   DO NOT CHANGE FIELD IDs / NAMES
========================================================= */

document
    .getElementById("riskForm")
    .addEventListener(
        "submit",
        async function(e) {

            e.preventDefault();


            const resultPanel =
                document.getElementById(
                    "result-panel"
                );


            /* Loading */

            resultPanel.style.display =
                "block";

            resultPanel.className =
                "processing";

            resultPanel.innerText =
                "⚙️ Executing ML Model. Analyzing payload...";


            /* =================================================
               CREATE BACKEND PAYLOAD
            ================================================= */

            const formData =
                new FormData(e.target);


            let dataPayload = {};


            formData.forEach(
                (value, key) => {

                    dataPayload[key] =
                        isNaN(value)
                            ? value
                            : Number(value);

                }
            );


            console.log(
                "Sending payload:",
                dataPayload
            );


            /* =================================================
               SEND TO FLASK BACKEND
            ================================================= */

            try {

                const response =
                    await fetch(
                        "https://harshivvaish/workload-api.hf.space/predict",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    dataPayload
                                )
                        }
                    );


                /* Check HTTP status */

                if (!response.ok) {

                    throw new Error(
                        "Backend returned HTTP " +
                        response.status
                    );

                }


                const result =
                    await response.json();


                console.log(
                    "Backend response:",
                    result
                );


                /* =================================================
                   PROCESS BACKEND RESPONSE
                ================================================= */

                if (
                    result.status ===
                    "success"
                ) {

                    const riskIndex =
                        result.risk_index;


                    /* HIGH RISK */

                    if (riskIndex > 65) {

                        resultPanel.className =
                            "risk-high";


                        resultPanel.innerHTML =

                            `
                            ⚠️ High Anomaly Detected!
                            <br>

                            <strong>
                                Overload Risk Index:
                                ${riskIndex}%
                            </strong>

                            <br>

                            <span style="
                                font-size:0.9rem;
                                font-weight:normal;
                            ">
                                Model flags excessive
                                physiological strain.
                                Recommend immediate
                                recovery protocol.
                            </span>
                            `;


                    }


                    /* LOW / NORMAL */

                    else {

                        resultPanel.className =
                            "risk-low";


                        resultPanel.innerHTML =

                            `
                            ✅ Trajectory Normal!
                            <br>

                            <strong>
                                Overload Risk Index:
                                ${riskIndex}%
                            </strong>

                            <br>

                            <span style="
                                font-size:0.9rem;
                                font-weight:normal;
                            ">
                                Training load and
                                physiological markers
                                indicate successful
                                adaptation.
                            </span>
                            `;

                    }


                }


                /* =================================================
                   BACKEND ERROR
                ================================================= */

                else {

                    resultPanel.className =
                        "risk-high";


                    resultPanel.innerText =
                        "Error from ML Engine: " +
                        result.message;

                }


            }


            /* =================================================
               CONNECTION ERROR
            ================================================= */

            catch(error) {

                resultPanel.className =
                    "risk-high";


                resultPanel.innerHTML =

                    `
                    ❌ Connection Error:
                    Cannot reach the backend.

                    <br>

                    <span style="
                        font-size:0.8rem;
                    ">
                        Ensure you ran
                        <strong>
                            python app.py
                        </strong>
                        in your terminal.
                    </span>
                    `;


                console.error(
                    "Backend error:",
                    error
                );

            }

        }
    );