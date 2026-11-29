Fruits= "apple,mango,bnana guavo,watermellon"
Fruits.split(",")
print(Fruits)

FirstName="Shani Abbasi"
SecondName=" Asma Arshad"
CompleteName=FirstName+SecondName
print(CompleteName)

# 1. Creating Strings
name = "Ali"
city = 'Bahawalpur'
message = """Welcome to Python Strings"""

print(name)
print(city)
print(message)


# 2. String Slicing
word = "Programming"

print(word[0:4])
print(word[3:7])
print(word[:5])
print(word[5:])
print(word[0:10:2])


# 3. Negative Indexing
word = "Programming"

print(word[-1])
print(word[-2])
print(word[-10])
print(word[-5])


# 4. Upper, Lower and Title
text = "python programming is fun"

print(text.upper())
print(text.lower())
print(text.title())


# 5. Strip and Replace
text = "  I love JavaScript  "

print(text.strip())
print(text.replace("JavaScript", "Python"))


# 6. Split and Join
text = "I am learning Python"

word = text.split()
print(word)

print("-".join(word))