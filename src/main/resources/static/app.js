document.addEventListener("DOMContentLoaded", function () {
  const askForm = document.getElementById("askForm");
  const questionInput = document.getElementById("question");
  const responseMessage = document.getElementById("responseMessage");

  askForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const question = questionInput.value.trim();

    if (!question) {
      showMessage("Please enter a question.", "error");
      return;
    }

    const formData = new FormData();
    formData.append("question", question);

    try {
      const response = await fetch(`/api/ask/${encodeURIComponent(question)}`);

      if (!response.ok) {
        throw new Error("Failed to submit question");
      }

      const result = await response.text();

      showMessage(result || "Question submitted successfully.", "success");
      askForm.reset();
    } catch (error) {
      showMessage("Error submitting question: " + error.message, "error");
    }
  });

  function showMessage(message, type) {
    responseMessage.textContent = message;
    responseMessage.className = "response " + type;
  }
});