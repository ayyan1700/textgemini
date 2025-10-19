
const supabaseUrl = 'https://ndqjubkkuczvyqcrigpm.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5kcWp1YmtrdWN6dnlxY3JpZ3BtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTA0MTYsImV4cCI6MjA3NjM4NjQxNn0.wn4d1RHsXe3x5Vm2WS3kQK8yaq1HoaS2izwd_ZOaLRI"
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey)


console.log(supabase);



console.log(supabase);
console.log(supabaseClient);

let signinButton = document.getElementById('signinBtn');

if (signinButton) {
    signinButton.addEventListener('click', async (e) => {
        e.preventDefault();

        let emailInput = document.getElementById('loginemail').value;
        let passwordInput = document.getElementById('loginpassword').value;

        // Log inputs for debugging
        console.log("Email:", emailInput);
        console.log("Password:", passwordInput);

        // Check if email and password are provided
        if (!emailInput || !passwordInput) {
            alert('Please enter both email and password.');
            return;
        }

        try {
            // Attempt to sign in with email and password
            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email: emailInput,
                password: passwordInput,
            });

            if (data) {
                console.log('Logged in:', data);
                window.location.href = 'texting.html';  // Redirect to the next page
            }

            if (error) {
                // Show error in alert if login fails
                console.log('Error:', error);  // Log full error object for better debugging
                alert(error.message);
            }
        } catch (err) {
            // Handle unexpected errors
            console.error('Error:', err);
            alert('Something went wrong. Please try again.');  // Use alert for unexpected errors
        }
    });
}
