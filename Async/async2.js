const fetchAllDataInParallel = async () => {
  console.time("Parallel Execution Time");

  // 1. إطلاق 3 طلبات API بنفس اللحظة (بالتوازي) وانتظار اكتمالها جميعاً
  const [usersResponse, postsResponse, commentsResponse] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/comments")
  ]);

  // 2. تحويل جميع الاستجابات إلى JSON بالتوازي أيضاً
  const [users, posts, comments] = await Promise.all([
    usersResponse.json(),
    postsResponse.json(),
    commentsResponse.json()
  ]);

  console.timeEnd("Parallel Execution Time");

  // 3. المتابعة بعد اكتمال كل المهام
  console.log("Users count:", users.length);
  console.log("Posts count:", posts.length);
  console.log("Comments count:", comments.length);
};

fetchAllDataInParallel();