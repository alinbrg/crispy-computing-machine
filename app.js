const openDialog = document.querySelector("#open-dialog");
const popupElement = document.querySelector("dialog");
const closeDialog = document.querySelector("#close-dialog");

openDialog.addEventListener("click", () => {
	popupElement.showModal();
});

closeDialog.addEventListener("click", () => {
	popupElement.close();
});

const form = document.querySelector("#form");
const titleInput = document.querySelector("#title");
const bodyInput = document.querySelector("#body");
const userIdInput = document.querySelector("#userId");

// const result = new Promise((resolve, reject) => {
// 	if (false) {
// 		resolve("success");
// 	} else {
// 		reject("403 error");
// 	}
// });

// result
// 	.then((message) => {
// 		console.log(message);
// 	})
// 	.catch((error) => {
// 		console.log(error);
// 	});

// console.log(4535);

// fetch("https://jsonplaceholder.typicode.com/posts/1")
// 	.then((response) => {
// 		// console.log(response.json());
// 		return response.json();
// 	})
// 	.then((data) => {
// 		if (!data) {
// 			throw new Error("მონაცემები ვერ მოიძებნა");
// 		}
// 		console.log(data);
// 	})
// 	.catch((error) => {
// 		console.log(error);
// 	});

function getAllPosts() {
	fetch("https://jsonplaceholder.typicode.com/posts", {
		method: "GET",
	})
		.then((response) => response.json())
		.then((data) => {
			console.log(data);
		})
		.catch((error) => {
			console.log(error);
		});
}

getAllPosts();

const postObject = {
	title: "test",
	body: "testttttttt",
	userId: 3,
};

async function createNewPost(post) {
	// fetch("https://jsonplaceholder.typicode.com/posts", {
	// 	method: "POST",
	// 	headers: {
	// 		"Content-type": "application/json; charset=UTF-8",
	// 	},
	// 	body: JSON.stringify(post),
	// })
	// 	.then((response) => response.json())
	// 	.then((data) => {
	// 		console.log(data);
	// 	})
	// 	.catch((error) => {
	// 		console.log(error);
	// 	});

	try {
		const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
			method: "POST",
			headers: {
				"Content-type": "application/json; charset=UTF-8",
			},
			body: JSON.stringify(post),
		});

		const data = await response.json();

		console.log(data);
	} catch (error) {
		console.log(error);
	}
}

// createNewPost(postObject);

form.addEventListener("submit", (e) => {
	e.preventDefault();

	// const newPost = {
	// 	title: titleInput.value,
	// 	body: bodyInput.value,
	// 	userId: Number(userIdInput.value),
	// };

	// console.log(newPost);

	const formDataInfo = new FormData(form);
	console.log(Object.fromEntries(formDataInfo));
	const postData = Object.fromEntries(formDataInfo);

	// for (const [key, value] of formDataInfo.entries()) {
	// 	console.log(`${key}: ${value}`);
	// }

	createNewPost(postData);
	form.reset();
});

// console.log(Object.entries(postObject));
