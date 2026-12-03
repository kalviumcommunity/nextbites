const isProd=process.env.NODE_ENV==="production";export default{output:"export",basePath:isProd?"/nextbites":"",images:{unoptimized:true},trailingSlash:true};
