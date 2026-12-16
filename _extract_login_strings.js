const fs = require('fs');
const h = fs.readFileSync('live_realme_auth.html', 'utf8');
// Extract CONTENT / SETTINGS strings for labels
const contentMatch = h.match(/CONTENT\s*=\s*(\{[\s\S]*?\});/);
if (contentMatch) {
  try {
    // may not be pure JSON; write raw
    fs.writeFileSync('_realme_content_raw.txt', contentMatch[1].slice(0, 8000));
    console.log('CONTENT len', contentMatch[1].length);
  } catch (e) { console.log(e.message); }
}
// Find key content strings via regex
const pairs = [...h.matchAll(/"(button_signin|heading|local_intro_generic|forgotpassword_link|createaccount_one_link|button_continue|requiredField_username|requiredField_password|placeholder_username|placeholder_password|remember_me|cancel_message|ver_but_send|ver_but_verify|ver_but_edit|ver_input_code|ver_fail_no_retry|ver_fail_server|ver_info_msg|ver_success_msg|display_name|email|new_password|reenter_password|error_passwordEntryMismatch|error_requiredFieldMissing|error_fieldIncorrect|error_passwordEntryMismatch|error_passwordPolicy|error_usernamePattern|error_passwordPattern|create[^"]*|forgot[^"]*|sign[^"]*)"\s*:\s*"((?:\\.|[^"\\])*)"/gi)];
const map = {};
pairs.forEach(m => { map[m[1]] = m[2].replace(/\\"/g, '"').replace(/\\n/g, '\n'); });
console.log(JSON.stringify(map, null, 2));
