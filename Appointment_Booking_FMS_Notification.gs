function onFormSubmit(e) {
  const ADMIN_EMAIL = 'info@eieioplay.com';

  const items = e.response.getItemResponses();
  const data = {};
  items.forEach(function (item) {
    data[item.getItem().getTitle().trim()] = item.getResponse();
  });

  const name     = data['Client Name'] || '';
  const phone    = data['Contact No'] || '';
  const date     = data['Appointment Date'] || '';
  const leadType = data['Lead Type'] || '';
  const email    = data['Email'] || '';

  const adminBody =
    'We have recieved a new response in Appointment Booking FMS!\n\n' +
    'Client Name: ' + name + '\n' +
    'Contact No: ' + phone + '\n' +
    'Email: ' + email + '\n' +
    'Appointment Date: ' + date + '\n' +
    'Lead Type: ' + leadType + '\n';

  GmailApp.sendEmail(ADMIN_EMAIL, 'New Response: ' + name + ' (' + leadType + ')', adminBody);

  if (email) {
    const clientBody =
      'Hello,\n\n' +
      
      'Thank you for contacting EIEIO Play!\n' +
      'We have received your appointment request.\n\n' +
      'Best regards!';

    GmailApp.sendEmail(email, 'Thanks for your form response', clientBody);
  }
}
function authorize() {
  GmailApp.sendEmail('info@eieioplay.com', 'Test mail', 'Permission sahi hai.');
  FormApp.getActiveForm();
}
