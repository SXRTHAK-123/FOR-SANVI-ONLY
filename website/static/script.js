function showQuestion() {

document.getElementById("question").style.display = "block";

}

function noClicked() {

document.getElementById("question").innerHTML = `
    <h2>No? Why? 😭</h2>

    <button onclick="showAreYouSure()">
        Continue
    </button>
`;

}

function yesClicked() {

showAreYouSure();

}

function showAreYouSure() {

document.getElementById("question").innerHTML = `
    <h2>Are you sure? 😏</h2>

    <button onclick="hearMeOut()">
        Yes
    </button>

    <button onclick="hearMeOut()">
        No
    </button>
`;

}

function hearMeOut() {

document.getElementById("question").innerHTML = `
    <h2>Okay okay 😭❤️</h2>

    <h3>But at least hear me out once?</h3>

    <button onclick="continuePage()">
        Continue
    </button>
`;

}

function continuePage() {

document.getElementById("question").innerHTML = `
    <h1>Dear Sanvi ❤️</h1>

    <p>
        Hey Sanvi, Sarthak here.
        Before you freak and say something, I want to tell you something.
        You are a beautiful soul, nothing less than an angel, and you deserve everything what you desire for.
        I know you might be really angry on me and I totally deserve that. I am here to apologise to you, for whatever I have done to you.
        At this point, my apologies do not stand a value. But still I want to. I was a total mess and YOU DIDN'T DESERVE THAT. Whatever you were suffering was because of me.
        I am extremely sorry for that. Your parents treat you like a princess and asshole me did that shit to you. YOU HAVE THE FULL RIGHT NOT TO FORGIVE ME. At some point, I don't deserve your forgiveness.
        I am sorry Sanvi for not being the guy you desired for. I am sorry Sanvi for not coming up to your expectations. 
        I always thank god to give me a bestfriend like you (more like a baby 😭😂❤️). 
        I AM SORRY SANVI, I AM SORRY FOR EVERYTHING. (SORRY FOR THE LESS DESIGNED WEBSITE, I MADE IT IN A DAY OR LESS THAN THAT)
    </p>

    <button onclick="showChanged()">
    Continue
</button>
`;

}

function showChanged() {

document.getElementById("question").innerHTML = `
    <h1>Why I Changed 🌱</h1>

    <p>
        When we were together, I made a mistake that I even regret today. It was a MISTAKE for me but a BETRAYAL FOR YOU. And I am very sorry about that.
        At that time, I was confused with my feelings and most importantly as you said "I don't know how to wait"
        This is not an explanation or clarification, it is just what I felt to tell you.
        YOU DO NOT TRUST ME, YOU ARE SCARED TO TAKE THE RISK, but Sanvi, I just want a chance. You do not owe me anything, I owe you everything. You are my responsibility.
        I know this trust building won't be that quick, It will gradually but I am ready only IF you are ready to give me a chance.
        
        Sanvi, I love being with you, I love spending time with you. I want to do the same, I want to spend my rest of my life with you. I know you might say I said the same thing before and ended up doing shit.
        But Sanvi this time, I won't let us be down. I know you may be thinking not trusting me again, trust me Sanvi, I am changed. And I am ready to change as how as you want me.
        I love you Sanvi, and there is no more explanation other than these 3 words.

    </p>

    <button onclick="showThankYou()">
        Continue
    </button>
`;

}

function showThankYou() {

document.getElementById("question").innerHTML = `
    <h1>Thank You ❤️</h1>

    <p>
        Thank you for every memory.
    </p>

    <p>
        Take care of yourself.
    </p>

    <p>
        Also sorry for the plain website 😭, I made it in less than a day
    </p>


    <h3>
        - Sarthak ❤️
    </h3>
`;

}