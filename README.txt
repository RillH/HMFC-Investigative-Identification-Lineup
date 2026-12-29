Here is the template for pages:

<!DOCTYPE html>
<html lang = "en">
  <head>
    <meta charset = "UTF-8">
    <title>NAME_HERE</title>
    <link rel = "stylesheet" href = "../css/style.css">
    <link rel = "stylesheet" href = "../css/entity_page_default.css">
    <script src = "../js/nav.js" defer></script>
  </head>
  <body>
    <div class = "wrapper">
      <my-nav></my-nav>
      <main>
        <div id = "basic-info">
          <h1>NAME_HERE</h1>

          <div id = "main-image"><img src = "../img/icons/IMAGE_FILEPATH_AND_EXTENSION_HERE"></div>

          <h4>Identification<h4>
          <div class = "container">
            <div class = "column">Aliases</div>
            <div class = "column">
              ALIAS_1_HERE<br>
              ALIAS_2_HERE
            </div>

            <div class = "column">Occupation</div>
            <div class = "column">OCCUPATION_HERE</div>
          </div>

          <h4>Biographical Information</h4>
          <div class = "container">
            <div class = "column">Age</div>
            <div class = "column">AGE_HERE</div>

            <div class = "column">Date of Birth</div>
            <div class = "column">DOB_HERE</div>

            <div class = "column">Relatives</div>
            <div class = "column">
              RELATIVE_1_HERE (RELATIONSHIP_AND_ADDITIONAL_INFO_HERE)<br>
              RELATIVE_2_HERE (RELATIONSHIP_AND_ADDITIONAL_INFO_HERE)
            </div>
          </div>

          <h4>Physical Description</h4>
          <div class = "container">
            <div class = "column">Species</div>
            <div class = "column">SPECIES_HERE</div>

            <div class = "column">Gender</div>
            <div class = "column">GENDER_HERE</div>

            <div class = "column">Pronouns</div>
            <div class = "column">PRONOUNS_HERE</div>

            <div class = "column">Height</div>
            <div class = "column">HEIGHT_HERE</div>

            <div class = "column">Weight</div>
            <div class = "column">WEIGHT_HERE</div>

            <div class = "column">Hair Color</div>
            <div class = "column">HAIR_COLOR_HERE</div>

            <div class = "column">Eye Color</div>
            <div class = "column">EYE_COLOR_HERE</div>
          </div>

          <h4>Personal Status</h4>
          <div class = "container">
            <div class = "column">Status</div>
            <div class = "column">STATUS_HERE</div>

            <div class = "column">Date of Death</div>
            <div class = "column">IF_DECEASED_DATE_OF_DEATH_HERE</div>

            <div class = "column">Cause of Death</div>
            <div class = "column">IF_DECEASED_CAUSE_OF_DEATH_HERE</div>
          </div>
        </div>

        <div>
          <h2>Overview</h2>
          <p>OVERVIEW_HERE</p>
        </div>

        <div>
          <h2>Appearance</h2>
          <p>APPEARANCE_HERE</p>
        </div>

        <div>
          <h2>Personality</h2>
          <p>PERSONALITY_HERE</p>
        </div>

        <div>
          <h2>Abilities</h2>
          <p>ABILITIES_HERE</p>
        </div>

        <div>
          <h2>Crimes</h2>
          <p>CRIMES_HERE</p>
        </div>

        <div>
          <h2>History</h2>
          <p>HISTORY_HERE</p>
        </div>

        <div>
          <h2>Relationships</h2>
          <p>RELATIONSHIPS_HERE</p>
        </div>

        <div>
          <h2>Trivia</h2>
          <p>TRIVIA_HERE</p>
        </div>

        <div>
          <h2>Inspo</h2>
          <p>INSPO_HERE</p>
        </div>

        <div>
          <h2>Gallery</h2>
          <img src = "../img/IMAGE_FILEPATH_AND_EXTENSION_HERE">
        </div>
      </main>
    </div>
  </body>
</html>

If you want to stylize your own page, please:
1. Create a new .css file in src/css (you can copy style.css as a base, but generally you can override stuff)
2. Add any fonts to src/assets/fonts (be sure to change the filepath in your css file)
3. Add any images to src/img

Feel free to add sub folders if it makes organization easier for you, just try not to mess with other people's files please and thank you :D
