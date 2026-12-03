/*
Student Names: Zulfaruly Ali, Abay Isatay, Kazi Akhmed
Student IDs: 240116046, 240116017, 240116065
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/
"use strict";

// Learner profile
const profileKey = "cipherquest.profile";

const profileForm = document.getElementById("profile-form");
const fullName = document.getElementById("full-name");
const emailInput = document.getElementById("university-email");
const preferredSubject = document.getElementById("preferred-subject");
const consentInput = document.getElementById("profile-consent");
const consentRow = document.getElementById("consent-row");
const profileButton = document.getElementById("profile-submit");
const profileFeedback = document.getElementById("profile-feedback");
const profileFields = [fullName, emailInput, preferredSubject, consentInput];

// Fill in a previously saved name and preferred subject.
function loadProfile() {
  try {
    const savedText = localStorage.getItem(profileKey);

    if (savedText !== null) {
      const profile = JSON.parse(savedText);

      if (profile && typeof profile.name === "string" && hasChamber(profile.subject)) {
        fullName.value = profile.name;
        preferredSubject.value = profile.subject;

        const chamberName = chambers[profile.subject].name;

        profileFeedback.textContent =
          "Welcome back, " + profile.name + ". Preferred chamber: " + chamberName + ".";
        profileButton.textContent = "Update profile";
      }
    }
  } catch (error) {
    // A profile can still be entered if the saved data cannot be read.
  }
}

// Validate every field and show errors before saving the profile.
function saveProfile(event) {
  event.preventDefault();

  const name = fullName.value.trim();
  const subject = preferredSubject.value;
  let firstInvalidField = null;

  for (let index = 0; index < profileFields.length; index++) {
    const input = profileFields[index];
    const message = document.getElementById(input.name + "-error");
    let valid = input.validity.valid;

    if (input === fullName && name.length < 2) {
      valid = false;
    }

    if (input === emailInput && valid) {
      // The email input checks the format. Also require a dot after the @.
      const address = emailInput.value.trim();
      const at = address.indexOf("@");
      const dot = address.indexOf(".", at + 1);

      if (dot === -1) {
        valid = false;
      }
    }

    if (input === preferredSubject && !hasChamber(subject)) {
      valid = false;
    }

    if (valid) {
      message.hidden = true;
      message.textContent = "";
      input.removeAttribute("aria-invalid");
    } else {
      message.textContent = message.getAttribute("data-message");
      message.hidden = false;
      input.setAttribute("aria-invalid", "true");

      if (firstInvalidField === null) {
        firstInvalidField = input;
      }
    }

    if (input === consentInput) {
      if (valid) {
        consentRow.classList.remove("error-visible");
      } else {
        consentRow.classList.add("error-visible");
      }
    }
  }

  if (firstInvalidField !== null) {
    profileFeedback.textContent = "";
    firstInvalidField.focus();
    return;
  }

  // Save the name and subject only.
  const profile = {
    name: name,
    subject: subject
  };

  try {
    localStorage.setItem(profileKey, JSON.stringify(profile));

    const chamberName = chambers[subject].name;

    profileFeedback.textContent =
      "Profile saved. Welcome, " + name + ". Preferred chamber: " + chamberName + ".";
    profileButton.textContent = "Update profile";
  } catch (error) {
    profileFeedback.textContent = "Profile accepted for this visit. This browser could not save it.";
  }
}
