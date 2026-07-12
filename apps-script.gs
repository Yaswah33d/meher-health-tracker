function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var timestamp = new Date();
  var sheet;

  if (data.type === 'meal') {
    sheet = ss.getSheetByName('Meals');
    sheet.appendRow([timestamp, data.meal, data.timeEaten, data.whatAte, data.onTime]);
  } else if (data.type === 'checklist') {
    sheet = ss.getSheetByName('Checklist');
    sheet.appendRow([timestamp, data.vitaminD, data.prenatal, data.snack, data.water, data.notes]);
  } else if (data.type === 'energy') {
    sheet = ss.getSheetByName('Energy Drops');
    sheet.appendRow([timestamp, data.timeEpisode, data.measureType, data.reading, data.feeling, data.notes]);
  }

  return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}