3. Design a responsive blog template using Bootstrap 5 components and utilities.  
give the code with out comments 
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bootstrap 5 Blog Template</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>


<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
        <a class="navbar-brand" href="#">MyBlog</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="#">Articles</a></li>
                <li class="nav-item"><a class="nav-link" href="#">About</a></li>
                <li class="nav-item"><a class="nav-link" href="#">Contact</a></li>
            </ul>
        </div>
    </div>
</nav>


<header class="bg-primary text-white text-center py-5">
    <div class="container">
        <h1>Welcome to My Blog</h1>
        <p class="lead">Latest articles, news, and updates</p>
    </div>
</header>


<div class="container my-5">
    <div class="row">
        <div class="col-lg-8">
            <div class="card mb-4">
                <img src="https://via.placeholder.com/800x350" class="card-img-top" alt="Blog Image">
                <div class="card-body">
                    <h3 class="card-title">First Blog Post</h3>
                    <p class="text-muted">Published on August 17, 2026</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae risus nec velit gravida luctus.</p>
                    <a href="#" class="btn btn-primary">Read More</a>
                </div>
            </div>


            <div class="card mb-4">
                <img src="https://via.placeholder.com/800x350" class="card-img-top" alt="Blog Image">
                <div class="card-body">
                    <h3 class="card-title">Second Blog Post</h3>
                    <p class="text-muted">Published on August 10, 2026</p>
                    <p>Curabitur non justo eget sapien malesuada dignissim. Integer convallis massa vitae sapien tempus.</p>
                    <a href="#" class="btn btn-primary">Read More</a>
                </div>
            </div>
        </div>


        <div class="col-lg-4">
            <div class="card mb-4">
                <div class="card-header">About</div>
                <div class="card-body">
                    <p>This blog shares articles on web development, technology, and programming.</p>
                </div>
            </div>


            <div class="card mb-4">
                <div class="card-header">Categories</div>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item">HTML</li>
                    <li class="list-group-item">CSS</li>
                    <li class="list-group-item">Bootstrap</li>
                    <li class="list-group-item">JavaScript</li>
                </ul>
            </div>


            <div class="card">
                <div class="card-header">Recent Posts</div>
                <ul class="list-group list-group-flush">
                    <li class="list-group-item"><a href="#" class="text-decoration-none">Getting Started with Bootstrap 5</a></li>
                    <li class="list-group-item"><a href="#" class="text-decoration-none">Responsive Web Design</a></li>
                    <li class="list-group-item"><a href="#" class="text-decoration-none">Top CSS Tips</a></li>
                </ul>
            </div>
        </div>
    </div>
</div>


<footer class="bg-dark text-white text-center py-3">
    <p class="mb-0">&copy; 2026 MyBlog. All Rights Reserved.</p>
</footer>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>


</body>
</html>
