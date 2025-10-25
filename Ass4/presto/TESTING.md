Component Testing
- ImageElement: responsible for rendering images on a slide. The following functionalities are tested:
    - Renders
    - Displays correct image
    - Has correct alt tag from supplied description
- PageNoLabel: is the label displayed for each slide to account for the slide number. Only its rendering and
  correct displayed number (based on provided prop) is tested due to simple component.
- RegisterTextInput: is a component wrapping the MUI TextField component. The following tests are run:
    - Renders
    - Calls provided onChange function
    - Calls provided onKeyDown function
- TextElement: responsible for rendering text on a slide. The following functionalities are tested:
    - Renders and correct text displayed
    - Correct font family
    - Correct font colour
    - Correct font size
- ToolbarButton: used as a button input for most toolbars in the project. The following functions are tested:
    - Renders button and correct name/text is displayed
    - Button calls provided onClick function when pressed
- VideoElement: responsible for rendering a video on a slide. The following functionalities are tested:
    - Renders video
    - Video can be clicked on

UI testing
Happy Path:
    As per the specifications of this assignment the happy path has been followed
    using Cypress to complete each action and make the appropriate checks to
    confirm that the intended effect has occurred. Some of the checks involved
    include: Checking that the page is the dashboard by ensuring that the correct
    components are on the DOM, confirming that the title has changed in the H2
    DOM element, Confirming that the presentation card on the dasboard has
    updated its thumbnail image appropriately, successfully confirming that the
    deleted presentation is not on the dashboard, checking that slides can be
    added by going back and forth between the slides whilst confirming that the
    slide next and previous buttons appear and disappear appropriately. Confirm
    that the user is back at the login page after clicking the logout button,
    and conversely on the dashboard when logging back in. The URLs were also
    checked at each page change.
Alternate Path:
    The alternate steps followed by a reasoning will be outlined below:
        1. Try to Login but fail because no account has been registered
        2. Register successfully
        3. Create two new presentations successfully
        4. Open the latest presentation and add 3 new slides successfully
        5. On the second slide add some text successfully
        6. Add an image to the third slide successfully
        7. Delete the first slide successfully
        8. Delete the now second slide (originally third) successfully
        10. Back on the edit page, open the version history successfully
        11. Go back to the third most latest version successfully and restore to this version
        13. Log out of the application successfully
        14. Register a new account successfully
        15. Log out of the application successfully
        16. Log in with the first account successfully.
    This path tests the error checking of the login page by testing
    if the appropriate error is shown when previously unregistered details are
    used to try and login. Two separate presentations are then made to show that
    multiple presenetations can be made at one point. A precise number of slides
    and manipulation of the current slide page and the elements on each slide
    are completed to show that the feature of successfully adding elements to
    the slides are possible. Deleting selected slides are then completed to show
    that the storage of each slides details persist and any indexing error
    related to the storage of the slides is not present. The version history
    functionality is then tested where the test is able to restore to the slide
    deck to the point prior to the deletion of the slides. A check that a user
    can successfully log in to two different accounts and display the appropriate
    presentation on each user profile dashboard. This path differ from the spec
    happy path by demonstrating the successful addition of different elements
    and the successful deletion and restoration of slide deck versions.