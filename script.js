
//SIMPLE IMPLEMENTATION OF CONNECT-FOUR GAME

//DEFINING CLOBAL VARIABLES
var rob = true;
var fn = "";
var sn = "";
var rowpointer = [5, 5, 5, 5, 5, 5, 5];
var winstatus = false;

//FUNCTION FOR CHANGING THE COLOR OF CELLES AND PROMTING WHOS TURN
function changecolor(cell) {
  if(!winstatus){
    if (rob) {
      $("td").eq(cell).css("background-color", "red");
      $("h3").html(
        fn + ":it is your turn, please pick a column to drop your blue chip."
      );
    } else {
      $("td").eq(cell).css("background-color", "blue");
      $("h3").html(
        sn + ":it is your turn, please pick a column to drop your blue chip."
      );
    }
  }
  rob = !rob;
}

//FUNCTION FOR INPUT NAMES
function getnames() {
  fn = prompt("Enter First Player's Name :");
  sn = prompt("Enter second Player's Name :");
  if (rob) {
    $("h3").html(
      fn + ":it is your turn, please pick a column to drop your blue chip."
    );
  } else {
    $("h3").html(
      sn + ":it is your turn, please pick a column to drop your blue chip."
    );
  }
}

//FUCNTION TO CHECK WINNER
      function checkwinner(){
      for (let rowc = 0; rowc < 6; ++rowc) {
        for (let j = 0; j < 4; ++j) {
          // console.log(rowc)
          if (
            $("tr").eq(rowc).find("td").eq(j).css("background-color") !==
              "rgb(126, 123, 123)" &&
            $("tr").eq(rowc).find("td").eq(j).css("background-color") ===
              $("tr")
                .eq(rowc)
                .find("td")
                .eq(j + 1)
                .css("background-color") &&
            $("tr").eq(rowc).find("td").eq(j).css("background-color") ===
              $("tr")
                .eq(rowc)
                .find("td")
                .eq(j + 2)
                .css("background-color") &&
            $("tr").eq(rowc).find("td").eq(j).css("background-color") ===
              $("tr")
                .eq(rowc)
                .find("td")
                .eq(j + 3)
                .css("background-color")
          ) {
            $('h2').remove();
            $('h3').remove();
            winstatus=true;
            if (rob) {
              $('h1').text(fn+' Wins Please Refresh The Page To Play again');
            } else {
              $('h1').text(sn+' Wins Please Refresh The Page To Play again');
            }
          }
        }
      }

      for (let colc = 0; colc < 7; ++colc) {
        for (let j = 0; j < 3; ++j) {
          if (
            $("tr").eq(j).find("td").eq(colc).css("background-color") !==
              "rgb(126, 123, 123)" &&
            $("tr").eq(j).find("td").eq(colc).css("background-color") ===
              $("tr")
                .eq(j + 1)
                .find("td")
                .eq(colc)
                .css("background-color") &&
            $("tr").eq(j).find("td").eq(colc).css("background-color") ===
              $("tr")
                .eq(j + 2)
                .find("td")
                .eq(colc)
                .css("background-color") &&
            $("tr").eq(j).find("td").eq(colc).css("background-color") ===
              $("tr")
                .eq(j + 3)
                .find("td")
                .eq(colc)
                .css("background-color")
          ) {
            $('h2').remove();
            $('h3').remove();
            winstatus = true;
            if (rob) {
              $('h1').text(fn+' Wins Please Refresh The Page To Play again');
            } else {
              $('h1').text(sn+' Wins Please Refresh The Page To Play again');
            }
            
          }
        }
      }
      return;
    }


//FUNCTION FOR FINDING INDEX OF CLICKED CELL AND DETECTING HORIZONTAL AND VERTICAL WIN
function IndexFinder() {
  $("td").click(function () {
    let colpointer = 5;

    let clickedrow = $(this).parent().index();
    let clickedcol = $(this).index();
    console.log(clickedrow, clickedcol);

    let cellIndex = clickedcol + rowpointer[clickedcol] * 7;
    console.log(cellIndex);

    if (rowpointer[clickedcol] < 0) {
      alert("The column if Full");
    } else {
      changecolor(cellIndex);
      rowpointer[clickedcol]--;
    }
    

    setTimeout(() => 
      {checkwinner()}, 0);
  });
}

//CALL FUNCTIONS
getnames();

IndexFinder();

