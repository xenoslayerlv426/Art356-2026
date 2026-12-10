function beginRecord() {
  if (isRecording) {
    endRecord();
    return;
  }

  // Stop playback and reset its timeline.
  const transport = Tone.getTransport();
  transport.stop();
  transport.seconds = 0;

  // Remove the previous playback sequence.
  if (playbackPart !== null) {
    playbackPart.dispose();
    playbackPart = null;
  }

  // Clear the previous take and start recording.
  recordedNotes = [];
  recordingStart = Tone.now();
  isRecording = true;
  recordButton.name = "Stop";
  playButton.name = "Play";
}

// Stop recording and display the saved note events.
function endRecord() {
  isRecording = false;
  recordButton.name = "Record";

  console.log("Recording stopped");
  console.table(recordedNotes);
}
