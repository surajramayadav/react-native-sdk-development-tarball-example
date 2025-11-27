require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "rn-hello-tarball-sdk"
  s.version      = package["version"]
  s.summary      = package["description"] || "React Native Hello Tarball SDK"
  s.homepage     = package["homepage"] || "https://github.com"
  s.license      = package["license"] || "MIT"
  s.authors      = package["author"] || { "Author" => "author@example.com" }
  s.platforms    = { :ios => "13.4" }
  s.source       = { :git => "https://github.com", :tag => "#{s.version}" }

  s.source_files = "ios/**/HelloWorldModule.{h,m,mm,swift}"

  s.dependency "React-Core"
end
