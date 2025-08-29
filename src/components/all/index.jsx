

function All(){
    return(
        <div className="backBackground">
            <h1>📘 React onChange Practice Tasks (Part 1)</h1>
            <p>This document contains the first 6 tasks for learning onChange in React, starting from beginner level.</p>
            <div className="taskContainer">
                <div className="task">
                    <h3>Task 1: Text Mirror as <span>MC</span></h3>
                    <p>•	Create an input field.</p>
                    <p>•	Display the typed text live below it.</p>
                    <p>Hint: Use useState to store the text and update it in onChange.</p>
                </div>
                <div className="task">
                    <h3>Task 2: Character Counter as <span>CC</span></h3>
                    <p>•	Create a textbox.</p>
                    <p>•	Show how many characters the user has typed.</p>
                    <p>Hint: Use value.length to count characters.</p>
                </div>
                <div className="task">
                    <h3>Task 3: Uppercase Text Converter as <span>TUC</span></h3>
                    <p>•	Create an input box.</p>
                    <p>•	Convert whatever the user types into uppercase in real-time.</p>
                    <p>Hint: Use toUpperCase() inside the onChange function.</p>
                </div>
            </div>
            <div className="taskContainer">
                <div className="task">
                    <h3>Task 4: Live Greeting as <span>Greet</span></h3>
                    <p>•	Input field: Enter your name.</p>
                    <p>•	Display: Hello, name! as they type.</p>
                    <p>Hint: Concatenate a string with the state value.</p>
                </div>
                <div className="task">
                    <h3>Task 5: Word Counter as <span>WC</span></h3>
                    <p>•	Input a sentence in a textbox.</p>
                    <p>•	Show the number of words typed.</p>
                    <p>Hint: Split the text by spaces → text.trim().split(" ").length.</p>
                </div>
                <div className="task">
                    <h3>Task 6: Password Strength Checker as <span>PS</span></h3>
                    <p>•	Create a password input box.</p>
                    <p>•	Show strength based on length:</p>
                    <li>Weak → less than 4 characters</li>
                    <li>Medium → 4–7 characters</li>
                    <li>Strong → 8+ characters</li>
                    <p>Hint: Use if-else conditions to check password length and display result.</p>
                </div>

            </div>
                ✅ These tasks will help students practice the basics of onChange in React with different input types.
            <h1>Note: Want to See Practically, Click the shortcuts of Tasks on NavBar...</h1>
            <p>Instruction: Click on Task name one time to see output, By clicking on task name again to close or come to home</p>
            <p>Search is additional task check it once :)</p>
            <h3>...Thank You...</h3>
        </div>
        
    )
}
export default All