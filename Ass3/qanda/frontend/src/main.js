import { BACKEND_PORT, TOKEN, USER_ID } from './config.js';
// A helper you may want to use when uploading new images to the server.
import { fileToDataUrl } from './helpers.js';

let currentPage = "login-form";
let threadIndex = 0;
let currThreadId = "";

// The following functions save, retrieve and invalidate the user's id and token
// from the local storage.
const saveToken = (token) => {
  try {
    localStorage.setItem(TOKEN, token);
  } catch (error) {
    alert("Error\t" + error);
  }
}

const getToken = () => {
  return localStorage.getItem(TOKEN);
}

const invalidateToken = () => {
  localStorage.removeItem(TOKEN);
}

const saveUserId = (id) => {
  try {
    localStorage.setItem(USER_ID, id);
  } catch (error) {
    alert("Error\t" + error);
  }
}

const getUserId = () => {
  return Number(localStorage.getItem(USER_ID));
}

const invalidateUserId = () => {
  localStorage.removeItem(USER_ID);
}

/**
 * Changes which part of the webapp is visible at any given time. The design
 * philosophy changed mid-way through the project and pages were rendered
 * and deleted when needed rather than being hidden. This is reflected in
 * some logic below.
 * @param {*} newPage 
 */
const changePage = (newPage) => {
  document.getElementById(currentPage).style.display = "none";
  document.getElementById(newPage).style.display = "flex";
  if (newPage === "dash-board") {
    resetThreadList();
    updateThreadList();
  }
  if (currentPage === "edit-thread-page") {
    const editPage = document.getElementById('edit-thread-page');
    const container = document.getElementById('logged-in');
    container.removeChild(editPage);
  }
  if (currentPage === "profile") {
    const profile = document.getElementById('profile');
    document.getElementById('logged-in').removeChild(profile);
  }
  currentPage = newPage;
}

/**
 * Creates an error alert using a modal
 * @param {*} message 
 */
const errorAlert = (message) => {
  const modalBackground = document.createElement('div');
  modalBackground.className = "modal-background column align-center";
  document.getElementById('main').appendChild(modalBackground);

  const alert = document.createElement('div');
  alert.className = "alert";
  document.getElementById('main').appendChild(alert);
  const alertHeader = document.createElement('div');
  alertHeader.className = "alert-header";
  alertHeader.textContent = "Error";
  alert.appendChild(alertHeader);
  const alertBody = document.createElement('div');
  alertBody.className = "alert-body";
  alertBody.textContent = message;
  const alertButtonContainer = document.createElement('div');
  alertButtonContainer.className = "row justify-right"
  const alertButton = document.createElement('button');
  alertButton.className = "standard-button";
  alertButton.textContent = "Close";
  alertButton.onclick = () => {
    document.getElementById('main').removeChild(modalBackground);
    document.getElementById('main').removeChild(alert);
  };
  alertButton.type = "button";
  alertButtonContainer.appendChild(alertButton);
  alertBody.appendChild(alertButtonContainer);
  alert.appendChild(alertBody);
};

/**
 * Creates a modal for editing and replying to comments.
 * @param {*} type 
 * @param {*} buttonName 
 * @param {*} submitFunction 
 * @param {*} content 
 */
const createCommentModal = (type, buttonName, submitFunction, content) => {
  const modalBackground = document.createElement('div');
  modalBackground.className = "modal-background column align-center";
  document.getElementById('main').appendChild(modalBackground);

  const alert = document.createElement('div');
  alert.className = "alert";
  document.getElementById('main').appendChild(alert);
  const alertHeader = document.createElement('div');
  alertHeader.className = "alert-header";
  alertHeader.textContent = type;
  alert.appendChild(alertHeader);
  const alertBody = document.createElement('div');
  alertBody.className = "alert-body column";
  const alertTextInput = document.createElement('textarea');
  alertTextInput.placeholder = "Comment";
  if (content !== null) {
    alertTextInput.value = content;
  }
  alertTextInput.addEventListener('input', () => {
    alertTextInput.style.height = "auto";
    alertTextInput.style.height = (alertTextInput.scrollHeight) + "px";
  });
  alertBody.appendChild(alertTextInput);
  const buttonContainer = document.createElement('div');
  buttonContainer.className = "row justify-right"
  const alertButton = document.createElement('button');
  alertButton.className = "standard-button";
  alertButton.textContent = buttonName;
  alertButton.onclick = () => {
    submitFunction(alertTextInput.value);
    document.getElementById('main').removeChild(modalBackground);
    document.getElementById('main').removeChild(alert);
  };
  alertButton.type = "button";
  buttonContainer.appendChild(alertButton);
  const closeButton = document.createElement('button');
  closeButton.className = "standard-button";
  closeButton.textContent = "Close";
  closeButton.onclick = () => {
    document.getElementById('main').removeChild(modalBackground);
    document.getElementById('main').removeChild(alert);
  };
  closeButton.type = "button";
  buttonContainer.appendChild(closeButton);
  alertBody.appendChild(buttonContainer);
  alert.appendChild(alertBody);
}

const postCall = (path, body) => {
  const token = getToken();
  return fetch('http://localhost:5005/' + path, {
    method: 'POST',
    headers: {
        'Content-type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    body: JSON.stringify(body)
	})
  .then((response) => response.json())
  .then((data) => {
    if (data.error) {
      errorAlert(data.error);
    }
    return data;
  });
};

const getCall = (path, queryString) => {
  const token = getToken();
  return fetch('http://localhost:5005/' + path + '?' + queryString, {
	  method: 'GET',
	  headers: {
      'Content-type': 'application/json',
		  'Authorization': `Bearer ${token}`
    },
	})
  .then((response) => response.json())
  .then((data) => {
    if (data.error) {
      errorAlert(data.error);
    }
    return data;
  });
};

const putCall = (path, body) => {
  const token = getToken();
  return fetch('http://localhost:5005/' + path, {
	  method: 'PUT',
	  headers: {
      'Content-type': 'application/json',
		  'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(body),
	})
  .then((response) => response.json())
  .then((data) => {
    if (data.error) {
      errorAlert(data.error);
    }
    return data;
  });
};

const deleteCall = (path, body) => {
  const token = getToken();
  return fetch('http://localhost:5005/' + path, {
	  method: 'DELETE',
	  headers: {
      'Content-type': 'application/json',
		  'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(body),
	})
  .then((response) => response.json())
  .then((data) => {
    if (data.error) {
      errorAlert(data.error);
    }
    return data;
  });
};

const resetThreadList = () => {
  threadIndex = 0;
  document.getElementById('thread-list').replaceChildren();
}

/**
 * Adds the next five threads to the thread-list on the dashboard.
 */
const updateThreadList = () => {
  getNextThreads()
  .then((data) => {
    if (!data.error) {
      for (const threadId of data) {
        addToThreadList(threadId, document.getElementById('thread-list'));
      }
    }
  });
}

/**
 * Gets the next five threads not on the dashboard
 * @returns 
 */
const getNextThreads = () => {
  return getCall('threads', `start=${threadIndex}`)
  .then((data) => {
    if (!data.error) {
      threadIndex += 5;
      return data;
    }
  });
}

/**
 * Gets all threads present in the database
 * @returns 
 */
const getAllThreads = () => {
  resetThreadList();
  return getNextThreads()
  .then((data) => {
    if (data.length === 0) {
      return data;
    } else if (!data.error) {
      return data.concat(getNextThreads());
    }
  });
}

/**
 * Gets the latest thread in the database
 * @returns 
 */
const getLatestThread = () => {
  return getAllThreads()
  .then((threads) => {
    if (!threads.error) {
      return latestThreadRecursion(threads);
    }
  });
}

/**
 * Recursion logic that checks the creation time of each thread to find
 * the latest thread.
 * @param {*} threads 
 * @returns 
 */
const latestThreadRecursion = (threads) => {
  const next = threads.shift();
  return getCall('thread', `id=${next}`)
  .then((thread) => {
    if (!thread.error && threads.length !== 1) {
      return latestThreadRecursion(threads)
      .then((latestThread) => {
        const currTime = (new Date(thread.createdAt)).getTime();
        const latestTime = (new Date(latestThread.createdAt)).getTime();
        if (currTime > latestTime) {
          return thread;
        } else {
          return latestThread;
        }
      });
    } else {
      return thread;
    }
  })
}

/**
 * Renders the content for a selected thread
 * @param {*} id 
 */
const gotoIndividualThread = (id) => {
  checkUserPermissions(id, "thread")
  .then((permission) => {
    getCall('thread', `id=${id}`)
    .then((data1) => {
      if (!data1.error) {
        document.getElementById('thread-title').textContent = data1.title;
        document.getElementById('thread-content').textContent = data1.content;
        document.getElementById('thread-likes').textContent = "Number of likes: " + data1.likes.length;
        const threadInteractions = document.getElementById('thread-interactions');
        threadInteractions.replaceChildren();
        
        const likeButton = document.createElement('button');
        if (Object.values(data1.likes).includes(getUserId())) {
          likeButton.textContent = "Unlike";
        } else {
          likeButton.textContent = "Like";
        }
        likeButton.className = "standard-button";
        threadInteractions.appendChild(likeButton);
        likeButton.addEventListener('click', () => {
          likeButtonListener();
        });

        const watchButton = document.createElement('button');
        if (Object.values(data1.watchees).includes(getUserId())) {
          watchButton.textContent = "Unwatch";
        } else {
          watchButton.textContent = "Watch";
        }
        watchButton.className = "standard-button";
        threadInteractions.appendChild(watchButton);
        watchButton.addEventListener('click', () => {
          watchButtonListener();
        });

        if (permission === true) {
          const editButton = document.createElement('button');
          editButton.textContent = "Edit";
          editButton.className = "standard-button";
          threadInteractions.appendChild(editButton);
          editButton.addEventListener('click', () => {
            editThreadListener(id);
          });

          const deleteButton = document.createElement('button');
          deleteButton.textContent = "Delete";
          deleteButton.className = "standard-button";
          threadInteractions.appendChild(deleteButton);
          deleteButton.addEventListener('click', () => {
            deleteButtonListener(id);
          });
        }
      
        currThreadId = id;
        renderComments(id);
        changePage('individual-thread-page');
      }
    });
  });
}

/**
 * Checks if a user has the permission to use certain buttons.
 * Admins always have permission and users only have permission if they
 * created the thread or comment.
 * @param {*} id 
 * @param {*} type 
 * @returns 
 */
const checkUserPermissions = (id, type) => {
  return getCall('user', `userId=${getUserId()}`)
  .then((data1) => {
    if (!data1.error) {
      if (data1.admin === true) {
        return true;
      } else if (type === "thread") {
        return getCall('thread', `id=${id}`)
        .then((data2) => {
          if (!data2.error && data2.creatorId === getUserId()) {
            return true;
          }
          return false;
        });
      } else if (type === "comment") {
        return getCall('comments', `threadId=${currThreadId}`)
        .then((data2) => {
          if (!data2.error) {
            const comment = data2.find((element) => element.id === id);
            if (comment.creatorId === getUserId()) {
              return true;
            }
          }
          return false;
        });
      }
    }
    return false;
  });
}

/**
 * Logic for when the like button is clicked on a thread.
 */
const likeButtonListener = () => {
  getCall('thread', `id=${id}`)
  .then((data) => {
    if (!data.error) {
      if (data.lock === true) {
        errorAlert(`This thread ${id} is locked`);
      } else {
        const turnOn = (! Object.values(data.likes).includes(getUserId()));
        putCall('thread/like', 
          {
            id: id,
            turnon: turnOn,
          })
        .then((data2) => {
          if (!data2.error) {
            let likes = 0;
            if (turnOn) {
              likeButton.textContent = "Unlike";
              likes = data.likes.length + 1;
            } else {
              likeButton.textContent = "Like";
              likes = data.likes.length - 1;
            }
            document.getElementById('thread-likes').textContent = "Number of likes: " + likes;
          }
        });
      }
    }
  });
}

/**
 * Logic for when the watch button is clicked on a thread.
 */
const watchButtonListener = () => {
  getCall('thread', `id=${id}`)
  .then((data) => {
    if (!data.error) {
      const turnOn = (! Object.values(data.watchees).includes(getUserId()));
      putCall('thread/watch', 
        {
          id: id,
          turnon: turnOn,
        })
      .then((data2) => {
        if (!data2.error) {
          
          if (turnOn) {
            watchButton.textContent = "Unwatch";
          } else {
            watchButton.textContent = "Watch";
          }
        }
      });
    }
  });
}

/**
 * Logic for when the edit button is clicked on a thread.
 */
const editThreadListener = (id) => {
  getCall('thread', `id=${id}`)
  .then((data) => {
    if (!data.error) {
      const container = document.getElementById('logged-in');

      const editPage = document.createElement('div');
      editPage.className = "hidden row justify-center";
      editPage.id = "edit-thread-page";

      const form = document.createElement('form');
      form.className = "column thread-page";
      form.role = "form";

      const titleInput = document.createElement('input');
      titleInput.className = "form-input";
      titleInput.type = "text";
      titleInput.placeholder = "Title";
      titleInput.value = data.title;
      form.appendChild(titleInput);

      const contentInput = document.createElement('textarea');
      contentInput.className = "form-input";
      contentInput.placeholder = "Content";
      contentInput.value = data.content;
      form.appendChild(contentInput);

      const privateInputContainer = document.createElement('div');
      privateInputContainer.className = "row align-center justify-center";
      const privateLabel = document.createElement('label');
      privateLabel.textContent = "Is Private?";
      privateInputContainer.appendChild(privateLabel);
      const privateInput = document.createElement('input');
      privateInput.className = "form-checkbox";
      privateInput.type = "checkbox";
      privateInput.checked = data.isPublic;
      privateInputContainer.appendChild(privateInput);
      form.appendChild(privateInputContainer);

      const lockInputContainer = document.createElement('div');
      lockInputContainer.className = "row align-center justify-center";
      const lockLabel = document.createElement('label');
      lockLabel.textContent = "Is Locked?";
      lockInputContainer.appendChild(lockLabel);
      const lockInput = document.createElement('input');
      lockInput.className = "form-checkbox";
      lockInput.type = "checkbox";
      lockInput.checked = data.lock;
      lockInputContainer.appendChild(lockInput);
      form.appendChild(lockInputContainer);

      const interactionsRow = document.createElement('div');
      interactionsRow.className = "row justify-center";
      const saveButton = document.createElement('button');
      saveButton.className = "form-input form-button";
      saveButton.type = "button";
      saveButton.textContent = "Save";
      saveButton.addEventListener('click', () => {
        putCall('thread', 
          {
            id: id,
            title: titleInput.value,
            isPublic: !privateInput.checked,
            lock: lockInput.checked,
            content: contentInput.value,
          })
        .then((data) => {
          if (!data.error) {
            gotoIndividualThread(id);
          }
        });
      });
      interactionsRow.appendChild(saveButton);
      const cancelButton = document.createElement('button');
      cancelButton.className = "form-input form-button";
      cancelButton.type = "button";
      cancelButton.textContent = "Cancel";
      cancelButton.addEventListener('click', () => {
        gotoIndividualThread(id);
      });
      interactionsRow.appendChild(cancelButton);
      form.appendChild(interactionsRow);

      editPage.appendChild(form);

      container.appendChild(editPage);

      changePage('edit-thread-page');
    }
  });
}

/**
 * Logic for when the delete button is clicked on a thread.
 */
const deleteButtonListener = (id) => {
  deleteCall('thread', 
    {
      id: id,
    })
  .then(() => {
    getLatestThread().then((data) => {
      gotoIndividualThread(data.id);
    });
  });
}

/**
 * Renders the comments on a thread page.
 */
const renderComments = (id) => {
  const threadComments = document.getElementById('thread-comments');
  threadComments.replaceChildren();
  retrieveComments(id)
  .then((data) => {
    renderRecursion(data, 0, data.length, data.length);
  });
}

/**
 * Recursively iterates over all the comments and adds them in order of
 * least indentation to greatest indentation.
 */
const renderRecursion = (arr, index, max, prevLen) => {
  if (index < max) {
    addComment(arr[index])
    .then((data) => {
      if (!data.error) {
        if (data === true) {
          arr.splice(index, 1);
          renderRecursion(arr, index, arr.length, arr.length + 1);
        } else {
          renderRecursion(arr, index + 1, max, prevLen);
        }
      }
    });
  } else if (arr.length !== 0 && arr.length !== prevLen) {
    renderRecursion(arr, 0, max, prevLen);
  }
}

/**
 * All comments in a thread are retrieved to be used in rendering. The comments
 * are first sorted in reverse-chronological order before being returned.
 * @param {*} id 
 * @returns 
 */
const retrieveComments = (id) => {
  return getCall('comments', `threadId=${id}`)
  .then((data) => {
    if (!data.error) {
      return data.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return dateB.getTime() - dateA.getTime();
      });
    }
  });
}

/**
 * Comments are added to the list as part of rendering the thread page.
 * Comments display user information, time since creation, number of likes as
 * well as buttons to like and reply.
 * @param {*} comment 
 * @returns 
 */
const addComment = (comment) => {
  return getCall('user', `userId=${comment.creatorId}`)
  .then((data) => {
    if (!data.error) {
      return getCall('comments', `threadId=${comment.threadId}`)
      .then((data2) => {
        if (!data2.error) {
          let parentId = comment.parentCommentId;
          let temp = parentId;
          let indentationLevel = 0;
          while (temp !== null) {
            temp = data2.find((element) => element.id === temp).parentCommentId;
            ++indentationLevel;
          }
          if (parentId === null) {
            parentId = "thread-comments";
          }
    
          const parent = document.getElementById(parentId);
          if (parent === null) {
            return false;
          }
    
          const commentColumn = document.createElement('div');
          commentColumn.className = "column";
          commentColumn.id = `${comment.id}`;
          parent.appendChild(commentColumn);

          const commentContainer = document.createElement('div');
          commentContainer.className = "comment-container row no-gap";
          commentColumn.appendChild(commentContainer);
    
          for (let i = 0; i < indentationLevel; ++i) {
            const indent = document.createElement('div');
            indent.className = "comment-indent";
            commentContainer.appendChild(indent);
          }
    
          const commentContent = document.createElement('div');
          commentContent.className = "column";
          commentContainer.appendChild(commentContent);
    
          const commentTitleRow = document.createElement('div');
          commentTitleRow.className = "row align-center";
          commentContent.appendChild(commentTitleRow);
    
          const commentPicture = document.createElement('img');
          commentPicture.src = data.image;
          commentPicture.className = "comment-pic";
          commentPicture.alt = "Profile Picture"
          commentTitleRow.appendChild(commentPicture);
    
          const commentName = document.createElement('div');
          commentName.className = "comment-name";
          commentName.textContent = data.name;
          commentName.addEventListener('click', () => {
            gotoProfile(comment.creatorId);
          })
          commentTitleRow.appendChild(commentName);
    
          const commentTime = document.createElement('div');
          commentTime.className = "comment-sub-info";
          commentTime.textContent = commentTimeStr(comment.createdAt);
          commentTitleRow.appendChild(commentTime);
    
          const commentLikeCounter = document.createElement('div');
          commentLikeCounter.className = "comment-sub-info";
          commentLikeCounter.textContent = `Liked by ${comment.likes.length} people`;
          commentTitleRow.appendChild(commentLikeCounter);
    
          const commentBody = document.createElement('div');
          commentBody.className = "comment-body";
          commentBody.textContent = comment.content;
          commentContent.appendChild(commentBody);
          
          const commentInteractions = document.createElement('div');
          commentInteractions.className = "row";
          commentContent.appendChild(commentInteractions);
    
          const commentLike = document.createElement('button');
          commentLike.type = "button";
          commentLike.className = "small-button";
          if (Object.values(comment.likes).includes(getUserId())) {
            commentLike.textContent = "Unlike";
          } else {
            commentLike.textContent = "Like";
          }
          commentLike.addEventListener('click', () => {
            commentLikeListener(comment, commentLike, commentLikeCounter);
          });
          commentInteractions.appendChild(commentLike);
    
          const commentReply = document.createElement('button');
          commentReply.type = "button";
          commentReply.className = "small-button";
          commentReply.textContent = "Reply";
          commentReply.addEventListener('click', () => {
            commentReplyListener(comment);
          });
          commentInteractions.appendChild(commentReply);

          checkUserPermissions(comment.id, "comment")
          .then((permission) => {
            if (permission) {
              const commentEdit = document.createElement('button');
              commentEdit.type = "button";
              commentEdit.className = "small-button";
              commentEdit.textContent = "Edit";
              commentEdit.addEventListener('click', () => {
                commentEditListener(comment);
              });
              commentInteractions.appendChild(commentEdit);
            }
          });
          return true;
        }
        return false; 
      })  
    }
  });
}

/**
 * Helper function to determine what text should be displayed for a comment
 * made at a given time.
 * @param {*} time 
 * @returns 
 */
const commentTimeStr = (time) => {
  const currentTime = Date.now();
  const commentedTime = (new Date(time)).getTime();
  const difference = currentTime - commentedTime;

  if (difference < 60000) {
    return "Just now"; // Posted less than a minute ago
  } else if (difference < 3600000) {
    const numMinutes = (difference - (difference % 60000)) / 60000;
    return `${numMinutes} minute(s) ago` // Posted 1-59 minutes ago
  } else if (difference < 86400000) {
    const numHours = (difference - (difference % 3600000)) / 3600000;
    return `${numHours} hour(s) ago` // Posted 1-23 hours ago
  } else if (difference < 604800000) {
    const numDays = (difference - (difference % 86400000)) / 86400000;
    return `${numDays} day(s) ago` // Posted 1-6 days ago
  } else {
    const numWeeks = (difference - (difference % 604800000)) / 604800000;
    return `${numWeeks} week(s) ago` // Posted 1-N weeks ago
  }
}

/**
 * Logic for when the like button is clicked on a comment.
 * @param {*} comment 
 * @param {*} button 
 * @param {*} counter 
 */
const commentLikeListener = (comment, button, counter) => {
  getCall('comments', `threadId=${comment.threadId}`)
  .then((data) => {
    const updatedComment = data.find((element) => element.id === comment.id);
    const turnOn = (! Object.values(updatedComment.likes).includes(getUserId()));
    putCall('comment/like', 
      {
        id: comment.id,
        turnon: turnOn,
      })
    .then((data) => {
      if (!data.error) {
        let likes = 0;
        if (turnOn) {
          button.textContent = "Unlike";
          likes = updatedComment.likes.length + 1;
        } else {
          button.textContent = "Like";
          likes = updatedComment.likes.length - 1;
        }
        counter.textContent = `Liked by ${likes} people`;
      }
    });
  })
}

/**
 * Logic for when the reply button is clicked on a comment. A modal is
 * created.
 * @param {*} comment 
 */
const commentReplyListener = (comment) => {
  const replyCall = (content) => {
    postCall('comment', {
      content: content,
      threadId: comment.threadId,
      parentCommentId: comment.id,
    })
    .then(() => {
      renderComments(currThreadId);
    });
  }
  createCommentModal("Reply to Comment", "Comment", replyCall, null);
}

/**
 * Logic for when the edit button is clicked on a comment. A modal is created.
 * @param {*} comment 
 */
const commentEditListener = (comment) => {
  const editCall = (content) => {
    putCall('comment', {
      id: comment.id,
      content: content,
    })
    .then(() => {
      renderComments(currThreadId);
    });
  }
  createCommentModal("Edit Comment", "Edit", editCall, comment.content);
}

/**
 * Adds threadListings to the dashboard.
 * @param {*} threadId 
 * @param {*} container 
 * @returns 
 */
const addToThreadList = (threadId, container) => {
  if (threadId === null) {
    return
  }
  getCall('thread', `id=${threadId}`)
  .then((data1) => {
    if (!data1.error) {
      getCall('user', `userId=${data1.creatorId}`)
      .then((data2) => {
        if (!data2.error) {
          countComments(threadId)
          .then((numComments) => {
            const listing = generateThreadListing(data1.title, data2.name, data1.createdAt, data1.likes.length, numComments);
            listing.addEventListener('click', () => {
              gotoIndividualThread(threadId);
            });
            container.appendChild(listing);
          })
        }
      });
    }
  });
}

/**
 * Counts the number of comments for a thread
 * @param {*} threadId 
 * @returns 
 */
const countComments = (threadId) => {
  return getCall('comments', `threadId=${threadId}`)
  .then((data) => {
    if (!data.error) {
      return data.length;
    }
  })
}

/**
 * Creates the summary-box representation of each thread to be displayed
 * on the dashboard and profiles of each user.
 * @param {*} title 
 * @param {*} author 
 * @param {*} date 
 * @param {*} likes 
 * @param {*} comments 
 * @returns 
 */
const generateThreadListing = (title, author, date, likes, comments) => {
  const listing = document.createElement('div');
  listing.className = 'thread-listing';
  listing.style.whiteSpace = 'pre-line';
  date = (new Date(date)).toDateString();
  listing.textContent = `${title}\r\nAuthor: ${author}\r\nDate: ${date}\r\tLikes: ${likes}\r\tComments: ${comments}`;
  return listing;
}

/**
 * Renders and goes to the profile pages of a given account. If the user is 
 * opening their own profile, they may edit their details. If the user is
 * an admin, they may alter the account-type of the target profile.
 * @param {*} userId 
 */
const gotoProfile = (userId) => {
  getCall('user', `userId=${userId}`)
  .then((userData) => {
    if (!userData.error) {
      const pageContainer = document.createElement('div');
      pageContainer.className = "row justify-center reverse-row-to-column align-center";
      pageContainer.id = "profile";
      document.getElementById('logged-in').appendChild(pageContainer);

      renderUserThreads(userId)
      .then((threads) => {
        pageContainer.appendChild(threads);

        const pageContents = document.createElement('div');
        pageContents.className = "thread-page column align-center";
        pageContents.style.maxWidth = "300px"
        pageContainer.appendChild(pageContents);

        const profileHeader = document.createElement('div');
        profileHeader.className = "row";
        pageContents.appendChild(profileHeader);

        const profilePic = document.createElement('img');
        profilePic.className = "profile-pic"
        profilePic.src = userData.image;
        profilePic.alt = "Profile Picture";
        profileHeader.appendChild(profilePic);

        const profileName = document.createElement('div');
        profileName.className = "profile-header";
        profileName.textContent = userData.name;
        profileHeader.appendChild(profileName);

        const profileEmail = document.createElement('p');
        profileEmail.textContent = `Email: ${userData.email}`;
        pageContents.appendChild(profileEmail);

        const profileType = document.createElement('p');
        profileType.textContent = "Account Type: ";
        if (userData.admin) {
          profileType.textContent += "Admin";
        } else {
          profileType.textContent += "Normal User";
        }
        pageContents.appendChild(profileType);

        const profileInteractions = document.createElement('form');
        profileInteractions.className = "column";
        profileInteractions.role = "form";
        pageContents.appendChild(profileInteractions);

        if (userId === getUserId()) {
          const editButton = document.createElement('button');
          editButton.className = "standard-button";
          editButton.type = "button";
          editButton.textContent = "Edit";
          editButton.addEventListener('click', () => {
            profileEditListener();
          });
          profileInteractions.appendChild(editButton);
        }

        getCall('user', `userId=${getUserId()}`)
        .then((selfUserData) => {
          if (selfUserData.admin || true) {
            const adminForm = document.createElement('form');
            adminForm.className = "column";
            adminForm.role = "form";
            const adminInput = document.createElement('select');
            adminForm.appendChild(adminInput);
            const optionMember = document.createElement('option');
            optionMember.value = "Member";
            optionMember.textContent = "Member";
            adminInput.appendChild(optionMember);
            const optionAdmin = document.createElement('option');
            optionAdmin.value = "Admin";
            optionAdmin.textContent = "Admin";
            adminInput.appendChild(optionAdmin);
  
            if (userData.admin) {
              adminInput.selectedIndex = 1;
            } else {
              adminInput.selectedIndex = 0;
            }
  
            const adminSubmit = document.createElement('button');
            adminSubmit.className = "standard-button";
            adminSubmit.type = "button";
            adminSubmit.textContent = "Update";
            adminSubmit.addEventListener('click', () => {
              const turnOn = (adminInput.value === "Admin");
              putCall('user/admin', {
                userId: userId,
                turnon: turnOn,
              })
              .then(() => {
                gotoProfile(userId);
              });
            });
            adminForm.appendChild(adminSubmit);
            profileInteractions.appendChild(adminForm);
          }
  
          changePage('profile');
        })
      })
    }
  })
}

/**
 * Logic for the edit button on a profile.
 */
const profileEditListener = () => {
  const editCall = (email, password, name, image) => {
    putCall('user', {
      email: email,
      password: password,
      name: name,
      image: image,
    })
    .then(() => {
      renderComments(currThreadId);
    });
  }
  createProfileModal(editCall);
}

/**
 * Helper function to create a modal for editing a profile.
 * @param {*} submitFunction 
 */
const createProfileModal = (submitFunction) => {
  const modalBackground = document.createElement('div');
  modalBackground.className = "modal-background column align-center";
  document.getElementById('main').appendChild(modalBackground);

  const alert = document.createElement('div');
  alert.className = "alert";
  document.getElementById('main').appendChild(alert);
  const alertHeader = document.createElement('div');
  alertHeader.className = "alert-header";
  alertHeader.textContent = "Edit Profile";
  alert.appendChild(alertHeader);
  const alertBody = document.createElement('div');
  alertBody.className = "alert-body column";
  alert.appendChild(alertBody);
  const emailInput = document.createElement('input');
  emailInput.type = "text";
  emailInput.placeholder = "Email";
  alertBody.appendChild(emailInput);
  const passwordInput = document.createElement('input');
  passwordInput.type = "text";
  passwordInput.placeholder = "Password";
  alertBody.appendChild(passwordInput);
  const nameInput = document.createElement('input');
  nameInput.type = "text";
  nameInput.placeholder = "Name";
  alertBody.appendChild(nameInput);
  const fileInput = document.createElement('input');
  fileInput.type = "file";
  fileInput.accept = "image/jpeg, image/png, image/jpg";
  alertBody.appendChild(fileInput);

  const buttonContainer = document.createElement('div');
  buttonContainer.className = "row justify-right"
  const alertButton = document.createElement('button');
  alertButton.className = "standard-button";
  alertButton.textContent = "Submit";
  alertButton.onclick = () => {
    if (fileInput.value.length !== 0) {
      fileToDataUrl(fileInput.files[0])
      .then((url) => {
        submitFunction(emailInput.value, passwordInput.value, nameInput.value, url);
        document.getElementById('main').removeChild(modalBackground);
        document.getElementById('main').removeChild(alert);
        gotoProfile(getUserId());
      });
    } else {
      submitFunction(emailInput.value, passwordInput.value, nameInput.value, null);
      document.getElementById('main').removeChild(modalBackground);
      document.getElementById('main').removeChild(alert);
      gotoProfile(getUserId());
    }
    
  };
  alertButton.type = "button";
  buttonContainer.appendChild(alertButton);
  const closeButton = document.createElement('button');
  closeButton.className = "standard-button";
  closeButton.textContent = "Close";
  closeButton.onclick = () => {
    document.getElementById('main').removeChild(modalBackground);
    document.getElementById('main').removeChild(alert);
  };
  closeButton.type = "button";
  buttonContainer.appendChild(closeButton);
  alertBody.appendChild(buttonContainer);
}

/**
 * Renders the threads for a user's profile.
 * @param {*} userId 
 * @returns 
 */
const renderUserThreads = (userId) => {
  return getAllThreads()
  .then((data) => {
    if (!data.error) {
      return filterRecursion(userId, data)
      .then((filteredThreads) => {
        filteredThreads = filteredThreads.filter( Number );
        const threadList = document.createElement('div');
        threadList.className = "column no-gap";
        for (const threadId of filteredThreads) {
          addToThreadList(threadId, threadList);
        }
        return threadList;
      })
    }
  })
  
}

/**
 * A recursive method to filter some given threads to only those made by a
 * given user.
 * @param {*} userId 
 * @param {*} threads 
 * @returns 
 */
const filterRecursion = (userId, threads) => {
  const threadId = threads.shift();
  return getCall('thread', `id=${threadId}`)
  .then ((threadInfo) => {
    if (!threadInfo.error) {
      let arr = [];
      if (threads.length !== 1) {
        return filterRecursion(userId, threads)
        .then((remainingArr) => {
          arr = arr.concat(remainingArr);
          if (threadInfo.creatorId === userId) {
            arr.push(threadId);
          }
          return arr;
        });
      } else {
        if (threadInfo.creatorId === userId) {
          arr.push(threadId);
        }
        return arr;
      }
    }
  });
}

/**
 * Logic for when the login button is clicked.
 */
document.getElementById('login-submission').addEventListener('click', () => {
  postCall('auth/login',
    {
      email: document.getElementById('email-input').value,
      password: document.getElementById('password-input').value,
    })
  .then((data) => {
    if (!data.error) {
      document.getElementById('login-form').style.display = "none";
      document.getElementById('logged-in').style.display = "flex";
      document.getElementById('login-form').reset();
      saveToken(data.token);
      saveUserId(data.userId);
      changePage('dash-board');
    }
  });
});

/**
 * Logic for when the register button is clicked.
 */
document.getElementById('register-submission').addEventListener('click', () => {
  const pwA = document.getElementById('password-register-one').value;
  const pwB = document.getElementById('password-register-two').value;
  if (pwA !== pwB) {
    errorAlert("Passwords do not match");
  } else {
    postCall('auth/register',
      {
        email: document.getElementById('email-register').value,
        password: document.getElementById('password-register-one').value,
        name: document.getElementById('name-register').value,
      })
    .then((data) => {
      if (!data.error) {
        document.getElementById('registration-form').style.display = "none";
        document.getElementById('logged-in').style.display = "flex";
        document.getElementById('registration-form').reset();
        saveToken(data.token);
        saveUserId(data.userId);
        putCall('user', {
          image: "../assets/profile.svg"
        })
        .then(() => {
          changePage('dash-board');
        });
      }
    });
  }
});

/**
 * Logic to swap from the login page to the register page.
 */
document.getElementById('form-to-register').addEventListener('click', () => {
  document.getElementById('login-form').style.display = "none";
  document.getElementById('registration-form').style.display = "flex";
  document.getElementById('login-form').reset();
});

/**
 * Logic to swap from the register page to the login page.
 */
document.getElementById('form-to-login').addEventListener('click', () => {
  document.getElementById('login-form').style.display = "flex";
  document.getElementById('registration-form').style.display = "none";
  document.getElementById('registration-form').reset();
});

/**
 * When the logo is clicked, the user is sent to the dashboard.
 */
document.getElementById('logo').addEventListener('click', () => {
  changePage('dash-board');
})

/**
 * Logic to logout from the system.
 */
document.getElementById('logout').addEventListener('click', () => {
  document.getElementById('login-form').style.display = "flex";
  document.getElementById('logged-in').style.display = "none";
  invalidateToken();
  invalidateUserId();
});

/**
 * Logic for moving to the create thread page.
 */
document.getElementById('create-thread-button').addEventListener('click', () => {
  changePage('create-thread-page');
});

/**
 * Logic for accessing your own profile.
 */
document.getElementById('self-profile-button').addEventListener('click', () => {
  gotoProfile(getUserId());
});

/**
 * The textarea's height auto-adjusts based on the text inputs given.
 */
document.getElementById('create-thread-content').addEventListener('input', () => {
  const textArea = document.getElementById('create-thread-content');
  textArea.style.height = "auto";
  textArea.style.height = (textArea.scrollHeight) + "px";
});

/**
 * Submission logic for creating a thread.
 */
document.getElementById('create-thread-submit').addEventListener('click', () => {
  postCall('thread',
    {
      title: document.getElementById('create-thread-title').value,
      isPublic: (!document.getElementById('create-thread-private').checked),
      content: document.getElementById('create-thread-content').value,
    })
  .then((data1) => {
    if (!data1.error) {
      document.getElementById('create-thread-form').reset();
      getCall('thread', `id=${data1.id}`)
      .then((data2) => {
        if (!data2.error) {
          gotoIndividualThread(data1.id);
        }
      });
    }
  });
});

/**
 * The 'More' button for the thread-list on the dashboard.
 */
document.getElementById('thread-list-button').addEventListener('click', () => {
  updateThreadList();
});

/**
 * The textarea's height auto-adjusts based on the text inputs given.
 */
document.getElementById('create-comment-content').addEventListener('input', () => {
  const textArea = document.getElementById('create-comment-content');
  textArea.style.height = "auto";
  textArea.style.height = (textArea.scrollHeight) + "px";
});

/**
 * Submission logic for creating a new comment on a thread.
 */
document.getElementById('create-comment-submit').addEventListener('click', () => {
  postCall('comment', {
    content: document.getElementById('create-comment-content').value,
    threadId: currThreadId,
    parentCommentId: null,
  })
  .then(() => {
    renderComments(currThreadId);
    document.getElementById('create-comment').reset();
  });
});