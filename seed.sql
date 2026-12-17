-- Demo data. Run once, after schema.sql, on an empty database.
BEGIN;
INSERT INTO members(name,phone,joined) VALUES
 ('Rahim','01700000000',date_trunc('month',CURRENT_DATE)),
 ('Karim','01700000001',date_trunc('month',CURRENT_DATE)),
 ('Hasan','01700000002',date_trunc('month',CURRENT_DATE));

INSERT INTO meal_records(member_id,date,breakfast,lunch,dinner)
SELECT id, CURRENT_DATE,
  CASE name WHEN 'Karim' THEN 0 ELSE 1 END, 1,
  CASE name WHEN 'Hasan' THEN 0 ELSE 1 END
FROM members;

INSERT INTO food_expenses(date,name,category,amount,buyer) VALUES
 (CURRENT_DATE,'Miniket rice','Rice',750,'Rahim'),
 (CURRENT_DATE,'Rui fish','Fish',450,'Karim');

INSERT INTO utility_expenses(date,name,amount) VALUES (CURRENT_DATE,'Electricity',900);

INSERT INTO deposits(member_id,date,amount,method)
SELECT id, CURRENT_DATE,
  CASE name WHEN 'Rahim' THEN 1500 WHEN 'Karim' THEN 1000 ELSE 500 END,
  CASE name WHEN 'Rahim' THEN 'bKash' WHEN 'Karim' THEN 'Cash' ELSE 'Nagad' END
FROM members;
COMMIT;
