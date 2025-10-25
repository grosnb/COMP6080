/* eslint-disable cypress/no-unnecessary-waiting */

describe('user happy path', () => {
  const src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAACgAAAAdkAQMAAAC1KMUXAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABlBMVEUA/wD///9vvVhRAAAAAWJLR0QB/wIt3gAAAAd0SU1FB+MGEQYtE5v4YVUAAAJiSURBVHja7cEBAQAAAIIg/69uSEABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwbkTrAAGFHLHBAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDE5LTA2LTE3VDA2OjQ1OjE5KzAwOjAwnLYHfAAAACV0RVh0ZGF0ZTptb2RpZnkAMjAxOS0wNi0xN1QwNjo0NToxOSswMDowMO3rv8AAAAAASUVORK5CYII=';
  const email = 'newemail@example.com';
  const password = 'newpassword';
  const name = 'sam jones';
  const presentationName = 'new presentation';
  const presentationNameUpdate = 'new presentation updated';

  const presentationNameNew = 'fresh presentation';

  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('happy path', () => {
    cy.url().should('include', 'login')

    // Register Successfully
    cy.contains('button', 'Go to Register').click();
    cy.url().should('include', 'register');
    cy.get('[name=RegisterEmailInput]').clear();
    cy.get('[name=RegisterEmailInput]').type(email);
    cy.get('[name=RegisterPasswordInput]').clear();
    cy.get('[name=RegisterPasswordInput]').type(password);
    cy.get('[name=RegisterConfirmPasswordInput]').clear();
    cy.get('[name=RegisterConfirmPasswordInput]').type(password);
    cy.get('[name=RegisterNameInput]').clear();
    cy.get('[name=RegisterNameInput]').type(name);
    cy.contains('button', 'Register').click();

    // Creates a new presentation successfully
    cy.url().should('include', 'dashboard');
    cy.get('[name=newPresentation]').click();
    cy.get('[name=PresentationNameField]').type(presentationName);
    cy.get('[name=CreatePresentation]').click();
    cy.get('img[name=CardMedia]').should('have.attr', 'src')

    // Updates the thumbnail and name of the presentation successfully
    cy.get(`[name='${presentationName}']`).click();
    cy.url().should('include', 'edit')
    cy.contains('h2', `${presentationName}`).should('exist');
    cy.get('[name=TitleEdit]').click();
    cy.get('[name=NewPresentationName]').clear();
    cy.get('[name=NewPresentationName]').type(presentationNameUpdate);
    cy.get('[name=UpdateTitle]').click();
    cy.contains('h2', `${presentationNameUpdate}`).should('exist');
    cy.get('label[name="Upload Thumbnail"]')
      .find('input[type="file"]')
      .selectFile('cypress/fixtures/green.png', { force: true });
    cy.wait(100)
    cy.get('button[name=BackButton]').click();
    cy.get('img[name=CardMedia]').should('have.attr', 'src').then(newsrc => {
      expect(newsrc).to.equal(src);
    })

    // Delete a presentation successfully
    cy.get(`[name='${presentationNameUpdate}']`).click();
    cy.get('button[name=DeletePresentation]').click();
    cy.get('button[name=Yes]').click();
    cy.get(`[name='${presentationNameUpdate}']`).should('not.exist')

    // Add some slides in a slideshow deck successfully
    cy.get('[name=newPresentation]').click();
    cy.get('[name=PresentationNameField]').type(presentationNameNew);
    cy.get('[name=CreatePresentation]').click();
    cy.get(`[name='${presentationNameNew}']`).click();
    cy.get('[name=AddSlide]').click();
    cy.get('[name=AddSlide]').click();
    cy.url().should('match', /\/3$/);

    // Switch between slides successfully
    cy.get('[name=NextSlide]').should('not.exist');
    cy.get('[name=PreviousSlide]').click();
    cy.url().should('match', /\/2$/);
    cy.get('[name=NextSlide]').click();
    cy.url().should('match', /\/3$/);
    cy.get('[name=PreviousSlide]').click();
    cy.get('[name=PreviousSlide]').click();
    cy.get('[name=PreviousSlide]').should('not.exist');
    cy.url().should('match', /\/1$/);

    // Logs out of the application successfully
    cy.get('button[name=Logout]').click();
    cy.url().should('include', 'login')

    // Logs back into the application successfully
    cy.get('[name=LoginEmailInput]').clear();
    cy.get('[name=LoginEmailInput]').type(email);
    cy.get('[name=LoginPasswordInput]').clear();
    cy.get('[name=LoginPasswordInput]').type(password);
    cy.contains('button', 'Login').click();
    cy.url().should('include', 'dashboard')
  })

  it('alternate path', () => {
    const emailalt = 'newemailalt@example.com';

    // Try to Login but fail because no account has been registered
    cy.url().should('include', 'login')
    cy.get('[name=LoginEmailInput]').clear();
    cy.get('[name=LoginEmailInput]').type(emailalt);
    cy.get('[name=LoginPasswordInput]').clear();
    cy.get('[name=LoginPasswordInput]').type(password);
    cy.contains('button', 'Login').click();
    cy.contains('p', 'Invalid email or password').should('exist');

    // Register successfully
    cy.contains('button', 'Go to Register').click();
    cy.url().should('include', 'register');
    cy.get('[name=RegisterEmailInput]').clear();
    cy.get('[name=RegisterEmailInput]').type(emailalt);
    cy.get('[name=RegisterPasswordInput]').clear();
    cy.get('[name=RegisterPasswordInput]').type(password);
    cy.get('[name=RegisterConfirmPasswordInput]').clear();
    cy.get('[name=RegisterConfirmPasswordInput]').type(password);
    cy.get('[name=RegisterNameInput]').clear();
    cy.get('[name=RegisterNameInput]').type(name);
    cy.contains('button', 'Register').click();
    cy.url().should('include', 'dashboard');

    // Create two new presentations successfully
    cy.get('[name=newPresentation]').click();
    cy.get('[name=PresentationNameField]').type(presentationName);
    cy.get('[name=CreatePresentation]').click();
    cy.get('[name=newPresentation]').click();
    cy.get('[name=PresentationNameField]').type(presentationNameNew);
    cy.get('[name=CreatePresentation]').click();

    // Open the latest presentation and add 3 new slides successfully
    cy.get(`[name='${presentationNameNew}']`).click();
    cy.url().should('include', 'edit')
    cy.contains('h2', `${presentationNameNew}`).should('exist');
    cy.get('[name=AddSlide]').click();
    cy.get('[name=AddSlide]').click();
    cy.get('[name=AddSlide]').click();
    cy.url().should('match', /\/4$/);
    cy.get('[name=NextSlide]').should('not.exist');

    // On the second slide add some text successfully
    cy.get('[name=PreviousSlide]').click();
    cy.get('[name=PreviousSlide]').click();
    cy.url().should('match', /\/2$/);
    cy.get('[name=CreateElement]').click();
    const textContent = 'This is the text.';
    cy.get('[name=TextHeight]').type('20');
    cy.get('[name=TextWidth]').type('20');
    cy.get('[name=TextText]').type(textContent);
    cy.get('[name=TextFontSize]').type('1.2');
    cy.get('[name=TextFontColour]').type('orange');
    cy.get('[name=CreateFormElement]').click();
    cy.url().should('match', /\/2$/);

    // Add an image to the third slide successfully
    cy.get('[name=NextSlide]').click();
    cy.url().should('match', /\/3$/);
    cy.get('[name=CreateElement]').click();
    cy.get('[name=CreateElementMenu]').click();
    cy.get('[name=Image]').click();
    const altImage = 'this is a new image';
    cy.get('[name=ImageHeight]').type('20');
    cy.get('[name=ImageWidth]').type('20');
    cy.get('[name="Image Upload"]')
      .find('input[type="file"]')
      .selectFile('cypress/fixtures/green.png', { force: true });
    cy.get('[name=ImageDescription]').type(altImage);
    cy.get('[name=CreateFormElement]').click();

    // Delete the first slide successfully
    cy.get('[name=PreviousSlide]').click();
    cy.get('[name=PreviousSlide]').click();
    cy.url().should('match', /\/1$/);
    cy.get('[name=DeleteSlide]').click();

    // Delete the now second slide (originally third) successfully
    cy.get('[name=NextSlide]').click();
    cy.get('[name=DeleteSlide]').click();

    // Back on the edit page, open the version history successfully
    cy.get('[name=HistoryButton]').click();

    // Go back to the third most latest version successfully and restore to this version
    cy.get('[name=2]').click();
    cy.get('[name=Restore]').click();
    cy.wait(1000);
    cy.get('[name=NextSlide]').click();
    cy.url().should('match', /\/2$/);
    cy.contains('p', `${textContent}`).should('exist');
    cy.get('[name=NextSlide]').click();
    cy.url().should('match', /\/3$/);
    cy.get(`[alt="${altImage}"]`).should('have.attr', 'src').then(newsrc => {
      expect(newsrc).to.equal(src);
    })
    cy.get('[name=NextSlide]').click();
    cy.get('[name=NextSlide]').should('not.exist');
    cy.url().should('match', /\/4$/);

    // Log out of the application successfully
    cy.get('button[name=Logout]').click();
    cy.url().should('include', 'login')

    // Register a new account successfully
    cy.contains('button', 'Go to Register').click();

    const newEmail = 'new email';
    const newPassword = 'new password';
    const newName = 'new name name';

    cy.url().should('include', 'register');
    cy.get('[name=RegisterEmailInput]').clear();
    cy.get('[name=RegisterEmailInput]').type(newEmail);
    cy.get('[name=RegisterPasswordInput]').clear();
    cy.get('[name=RegisterPasswordInput]').type(newPassword);
    cy.get('[name=RegisterConfirmPasswordInput]').clear();
    cy.get('[name=RegisterConfirmPasswordInput]').type(newPassword);
    cy.get('[name=RegisterNameInput]').clear();
    cy.get('[name=RegisterNameInput]').type(newName);
    cy.contains('button', 'Register').click();
    cy.url().should('include', 'dashboard');
    cy.wait(1000);
    cy.get(`[name='${presentationNameUpdate}']`).should('not.exist')

    // Log out of the application successfully
    cy.get('button[name=Logout]').click();
    cy.url().should('include', 'login')

    // Log in with the first account successfully.
    cy.get('[name=LoginEmailInput]').clear();
    cy.get('[name=LoginEmailInput]').type(emailalt);
    cy.get('[name=LoginPasswordInput]').clear();
    cy.get('[name=LoginPasswordInput]').type(password);
    cy.contains('button', 'Login').click();
  })
})
